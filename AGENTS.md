# AGENTS.md: gfrogames-site (gfrogames.com)

The G-Fro Press games directory and the home of every G-Fro browser game. It's static, hosted on GitHub Pages from `main` / root at https://gfrogames.com.
Since Dec 30, 2026, all games moved here from the old `GFroelich-coder/games` repo, and games.gfroanalytics.com now redirects here path-for-path. New game builds target THIS repo.

## Layout
- `index.html`: games directory home (Play now cards plus Coming soon). Each card has title, 1–2 line description, player/platform note, and a Play button. VertiXe also has an Info button (`/vertixe/`).
- `404.html`, `assets/` (site CSS `site.css` or similar, `gfro-logo-192.png`, `favicon.svg`, `games-hub.css` from the old hub, `vertixe.css`, `gfro-ed.css`).
- `vertixe/`: VertiXe story/landing page. `vertixe/game/`: the Phaser game. It includes a `#vxsave=` import script that must run before game scripts (copies `vertixe-*` localStorage keys only when missing, then strips the hash). Don't remove it.
- `tank-cubes/`: Tank Cubes (Phaser). Online rooms use the Cloudflare Worker `https://tank-cubes-server.gfro-games.workers.dev`. `tank-cubes-server/` holds the Worker source; its origin allowlist must include gfrogames.com and www.gfrogames.com, and changes need a Worker redeploy by the Tank Cubes owner.
- `gfro-ed/`: educational games: `hen-fish-harbor/` (Next.js static export; keep paths) and `block-lab/` (exported bundle).
- External: Wisconsin Sheepshead is an external app card linking to https://wisconsin-sheepshead.apps.grok.bot (new tab). Piratagem is "Coming soon" with no link.

## Ownership (who decides game rules)
VertiXe: VertiXE bot (Henry's game). Tank Cubes: Tank Cubes bot. Hen-Fish Harbor and BlockLab: Eddie - Educator. Sheepshead: Sheepshead bot. Piratagem: Piratagem bot. Directory and site shell: G-Fro Games. Change only the game named in your brief.

## Game build rules
- Phaser and PeerJS load from jsDelivr. Pin versions and don't swap CDNs without a reason.
- Saves use localStorage keyed by origin (`vertixe-*`, `tankCubes*`, `henfish-harbor-v1`, `blocklab.v1`). Never rename keys without a migration; see any save-migration notes in the game folder.
- Keep relative asset paths so pages work at both `/path/` and `/path/index.html`.
- Test games headlessly where a test hook exists. For multiplayer, test two sessions. Cap any sim or retry loop with a time limit.

## Known gotchas
- The 404 page and old redirect stubs live in the `games` repo, not here; don't recreate them.
- Changing `index.html` cards: keep the data in one easy-to-edit block.
- BlockLab's exported bundle still shows a family-name label on its own screen (from the source export). Fix it in the BlockLab source only if the brief asks.
## House rules (all G-Fro sites)
- Family-friendly, wholesome, kid-safe. No politics, influencer culture, or edgy content.
- Never put personal family names on the site (games' own Credits screens excepted). Never write "G-Fro Analytics, LLC" or "Froelich" in site copy. Brand is "G-Fro Press" (with a space).
- Imprints: Back Deck Books (adult puzzles), Firelight Press (journals and logbooks), Firefly Creek Books (kids' puzzle and picture books).
- PRs only: work on a new branch from the latest `main`, open one PR, never push to `main` or merge. The owner approves merges.
- Do NOT add, edit, or delete the `CNAME` file. GitHub manages it from the Pages custom-domain setting. DNS (Cloudflare, gray cloud) is handled outside the repo.
- Plain static HTML/CSS/JS. No bundler, no frameworks, and no new dependencies unless the brief names them.
- Keep diffs small. Batch related fixes into one run. Stop-if-stuck: if the same step fails 2–3 times, stop and report what is blocked instead of retrying.

## Look (starry night page, cabin cards)
- Page background: vertical gradient #1B2D5C to #0D1838, with a CSS-only cream/white star speckle. Header/footer #0A1430, border rgba(247,241,227,0.15).
- Text on the dark page, header, and footer: cream #F7F1E3, muted #C9BFA8, links #E9C98B (hover #F7F1E3, underlined). Focus ring on dark areas 2px #E9C98B.
- Card/panel #FFFBF2, card borders #D8CBB0. Body text #3B2A1E, muted text #6B5442, headings and links #2F5233 (link hover #1F3A23, links underlined).
- Primary button #7A4E2D with text #FFF8EC (hover #5E3A20). Secondary button: transparent fill, #7A4E2D text and border.
- Accent maroon #7A2E2E, used sparingly. Focus ring inside cards 2px #2F5233.
- Keep WCAG AA contrast (body text 4.5:1 or better).
- Header: G-Fro logo (`assets/gfro-logo-192.png`, about 40px) plus the "G-Fro Press" wordmark. Nav: Home (gfropress.com), Books (gfrobooks.com), Games (gfrogames.com).
- Footer: "© 2026 G-Fro Press" plus "Follow us on X: @GFroPress" (https://x.com/GFroPress).
- Images: optimized, under ~60 KB each, with width/height set, `loading="lazy"` below the fold, and real alt text.

## Checks before opening a PR
- Serve locally: `python3 -m http.server 8000`, then open each changed page.
- At 360px wide: no horizontal scroll and no overlapping text. Desktop at 1280px looks balanced.
- No 404s in the browser console for assets. All external links use `target="_blank" rel="noopener"`.
- Screenshots only when the layout is the point: at most 2 (desktop plus 360px).
