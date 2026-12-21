"""Add Nathan's new papers to data/publications.json.

Runs weekly from GitHub Actions. It asks two free public sources, ORCID and
OpenAlex, for works linked to Nathan's ORCID iD, and appends any work that is
not already in the list (matched by DOI or by title). Entries already in the
file, with their hand-written notes and tags, are never changed or removed.
"""

import json
import re
import sys
import urllib.request
from pathlib import Path

ORCID = "0009-0002-0279-9314"
FILE = Path(__file__).resolve().parent.parent / "data" / "publications.json"
HEADERS = {"User-Agent": "personal-academic-site-updater", "Accept": "application/json"}


def get(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def key(title):
    return re.sub(r"[^a-z0-9]", "", (title or "").lower())[:80]


def clean_doi(doi):
    return (doi or "").lower().replace("https://doi.org/", "").strip() or None


def from_openalex():
    out = []
    data = get(f"https://api.openalex.org/works?filter=author.orcid:{ORCID}&per-page=200")
    for w in data.get("results", []):
        if w.get("type") in ("erratum", "paratext", "peer-review", "preprint", "dataset"):
            continue
        src = ((w.get("primary_location") or {}).get("source") or {}).get("display_name") or ""
        names = [a["author"]["display_name"] for a in w.get("authorships", []) if a.get("author")]
        doi = clean_doi(w.get("doi"))
        out.append({
            "y": str(w.get("publication_year") or ""),
            "t": (w.get("title") or "").strip(),
            "a": ", ".join(names),
            "v": src,
            "doi": doi,
            "u": f"https://doi.org/{doi}" if doi else None,
        })
    return out


def from_orcid():
    out = []
    data = get(f"https://pub.orcid.org/v3.0/{ORCID}/works")
    for g in data.get("group", []):
        s = (g.get("work-summary") or [{}])[0]
        title = (((s.get("title") or {}).get("title") or {}).get("value") or "").strip()
        year = (((s.get("publication-date") or {}).get("year") or {}).get("value")) or ""
        venue = ((s.get("journal-title") or {}) or {}).get("value") or ""
        doi = None
        for e in ((s.get("external-ids") or {}).get("external-id") or []):
            if e.get("external-id-type") == "doi":
                doi = clean_doi(e.get("external-id-value"))
        out.append({"y": str(year), "t": title, "a": "", "v": venue, "doi": doi,
                    "u": f"https://doi.org/{doi}" if doi else None})
    return out


def main():
    pubs = json.loads(FILE.read_text())
    seen_doi = {clean_doi(p.get("doi")) for p in pubs if p.get("doi")}
    seen_title = {key(p["t"]) for p in pubs}

    found = []
    for name, fn in (("OpenAlex", from_openalex), ("ORCID", from_orcid)):
        try:
            found += fn()
        except Exception as e:  # one source being down shouldn't stop the other
            print(f"{name} skipped: {e}", file=sys.stderr)

    added = []
    for w in found:
        if not w["t"] or not w["y"] or w["y"] < "2019":
            continue
        if (w["doi"] and w["doi"] in seen_doi) or key(w["t"]) in seen_title:
            continue
        entry = {k: v for k, v in w.items() if v}
        entry["auto"] = True
        pubs.append(entry)
        added.append(entry)
        seen_title.add(key(w["t"]))
        if w["doi"]:
            seen_doi.add(w["doi"])

    if not added:
        print("No new publications.")
        return

    pubs.sort(key=lambda p: p["y"], reverse=True)  # stable: keeps order within a year
    FILE.write_text("[\n" + ",\n".join(json.dumps(p, ensure_ascii=False) for p in pubs) + "\n]\n")
    for p in added:
        print(f"Added {p['y']}: {p['t']}")


if __name__ == "__main__":
    main()
