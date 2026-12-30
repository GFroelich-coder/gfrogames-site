# G-Fro Press games

Static games directory for [gfrogames.com](https://gfrogames.com/). The site lists G-Fro Press browser games and links to each game’s existing play page. It does not copy or host game code.

## Pages

- `index.html` — games list
- `404.html` — missing-page screen, same header and footer
- `assets/site.css` — shared styles
- `assets/gfro-logo-192.png` — site logo, favicon, and apple-touch icon
- `.nojekyll` — lets GitHub Pages serve the files as-is

## Preview locally

From the repo root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

No build step, frameworks, or extra packages are required.

## Add a game

Keep the game list in `index.html`. That file is the only place cards and coming-soon titles live.

1. Confirm the game has a public play URL that returns HTTP 200 and actually loads in a browser.
2. Read the game’s own page or README and write one or two plain sentences. Use the game’s own title only. Do not add personal names, family names, or sales language. If the game talks about scoring, use “knockouts”.
3. Copy one `<li>` card inside the **Play now** list. Fill in:
   - the title in `<h3>`
   - one or two sentences
   - player count or devices, if that is clear
   - the Play link: `target="_blank"` and `rel="noopener"`
4. If a title is planned but has no working public play URL, add the title only under **Coming soon**. Do not add a link.
5. When a coming-soon title later has a working play URL, move it into the Play now list as a full card.

Play links may point at the existing games host. Visible page copy should stay on the G-Fro Press brand.

## Publish

After this work is merged to `main`, GitHub Pages can deploy from **main / (root)**. Do not add a `CNAME` file here; custom domains are approved separately.
