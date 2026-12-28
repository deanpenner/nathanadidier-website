# nathanadidier.com

Personal academic website for Nathan A. Didier, served with GitHub Pages.

- `index.html`: the Modern design, which visitors see first
- `bold.html`: the Bold design, with Nathan's headshot (`images/portrait.jpg`)
- `classic.html`: the Classic brown header design
- `designs.js`: the footer switcher that flips between the three
- `data/site.json`: the words shared by all three (tagline, bio, background, contact, MAPTAC, open code)
- `content.js`: puts `data/site.json` and `data/publications.json` into the pages
- `modern.js`, `bold.js`: behaviour for those two designs
- `bear-down/`: a hidden football mini-game (click the period in "Nathan A.", or the coral one after "noise" on Modern)

## Editing the text

Open the repository in [Pages CMS](https://app.pagescms.org). `.pages.yml` sets up two forms there, Site text and Publications, plus the `images` folder. Saving commits to `main`, and the site updates a minute or two later on all three designs.

The shared words also appear in the three HTML files, but only as a backup for when `data/site.json` can't load. Edit `data/site.json`, not the HTML. Headlines, section names and other small labels differ by design and are only in the HTML.

## Publications

`data/publications.json` holds the publication list. Every Monday the "Update publications" action checks ORCID and OpenAlex for new papers linked to ORCID 0009-0002-0279-9314 and adds them, marked `"auto": true`. Entries already in the file are never changed, so hand edits are safe. Run it any time from the Actions tab.
