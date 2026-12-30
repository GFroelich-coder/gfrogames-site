# G-Fro Press games

Static games site for [gfrogames.com](https://gfrogames.com/). The home page lists the games. Each game lives in its own folder and is served from this repo.

## Pages

- `index.html` — games list
- `404.html` — missing-page screen, same header and footer
- `vertixe/` — VertiXe about page and playable game. A one-time `#vxsave=` import can copy older VertiXe saves onto this site without overwriting keys that already exist.
- `tank-cubes/` — Tank Cubes
- `gfro-ed/` — learning games, including Hen-Fish Harbor and BlockLab
- `assets/site.css` — G-Fro Press home and 404 styles
- `assets/games-hub.css` — styles for the VertiXe and learning-games landing pages
- `assets/gfro-logo-192.png` — site logo, favicon, and apple-touch icon
- `.nojekyll` — lets GitHub Pages serve folders such as `_next`

## Preview locally

From the repo root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

No build step is required to preview the site.

## Add a game

Keep the home-page list in `index.html`.

1. Put the game in its own folder, using the same path players will open.
2. Confirm the play URL returns HTTP 200 and the game loads, including scripts, styles, and audio.
3. Read the game’s own page or README and write one or two plain sentences. Use the game’s own title only. Do not add personal names, family names, or sales language. If the game talks about scoring, use “knockouts”.
4. Copy one `<li>` card inside the **Play now** list. Fill in the title, description, player count or devices if clear, and a relative Play link.
5. If a title is planned but has no working public play URL, add the title only under **Coming soon**. Do not add a link.
6. When a coming-soon title later has a working play URL, move it into the Play now list as a full card.

Visible page copy should stay on the G-Fro Press brand. In-game Credits screens can keep their own credits.

## Publish

GitHub Pages can deploy from **main / (root)**. The existing `CNAME` is `gfrogames.com`. Do not copy a CNAME from another games host.
