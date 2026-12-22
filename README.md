# nathanadidier.com

Personal academic website for Nathan A. Didier, served with GitHub Pages.

- `index.html`: the Modern design, which visitors see first
- `bold.html`: the Bold design, with Nathan's headshot (`portrait.jpg`)
- `classic.html`: the Classic brown header design
- `designs.js`: the footer switcher that flips between the three
- `content.js`: his background and publications, shared by all three
- `modern.js`, `bold.js`: behaviour for those two designs
- `bear-down/`: a hidden football mini-game (click the period in "Nathan A.", or the coral one after "noise" on Modern)

The About and Projects text is written into each of the three HTML files, so change it in all three.

## Publications

`data/publications.json` holds the publication list. Every Monday the "Update publications" action checks ORCID and OpenAlex for new papers linked to ORCID 0009-0002-0279-9314 and adds them, marked `"auto": true`. Entries already in the file are never changed, so hand edits are safe. Run it any time from the Actions tab.
