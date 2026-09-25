# yasinskiy.se

Static site. Hand-written HTML, CSS and vanilla JS — no framework, no
build step, no CDN, no third-party requests. Everything the page loads
is served from this same origin.

## Files

```
index.html
styles.css
main.js
favicon.svg
og.png            (placeholder — see PLACEHOLDERS.md)
robots.txt
sitemap.xml
_headers          (Cloudflare Pages / Netlify header syntax)
fonts/            self-hosted woff2 subsets (SIL OFL)
PLACEHOLDERS.md    every [[ ]] gap in the copy, listed
docs/             planning (not deployed — see .assetsignore)
  content-hierarchy.md   page structure and content rules
  reference-notes.md     what we borrow from / avoid in the reference site
  design-concepts/       three design-system concepts + live specimen
  figma-prompt.md        draft prompt for generating the design in Figma
```

## Before you deploy

1. Open `PLACEHOLDERS.md` and fill in (or decide to leave) every item.
   Search the HTML for `[[` to find each one in context.
2. Replace `og.png` with real 1200×630 artwork.
3. Add the P2000 OS screenshots (same-origin images only — see CSP in
   `_headers`).

## Deploying

Any static host works. No build step — deploy the folder as-is.

**Cloudflare Pages**
- Connect the repo, or drag-and-drop the folder in the dashboard.
- Build command: none. Output directory: `/` (repo root).
- `_headers` is read automatically by Pages.
- Prefer an EU region for the project if your account lets you choose one.

**Netlify**
- Same idea: no build command, publish directory `/`.
- `_headers` is Netlify's own supported file format, so it's read as-is.

**GitHub Pages**
- Push the folder to the repo's default branch (or a `gh-pages` branch)
  and enable Pages in the repo settings.
- GitHub Pages does not apply `_headers` — if you deploy here, add the
  security headers via a CDN in front (e.g. Cloudflare) instead.

## DNS for yasinskiy.se

Point the domain at whichever host you choose:
- Cloudflare Pages: add the domain in the Pages project's "Custom
  domains" tab; Cloudflare manages the DNS record for you if the zone
  is already on Cloudflare.
- Netlify: add the domain in Site settings → Domain management, then
  point your registrar's DNS (an `A`/`ALIAS` record at the apex, or a
  `CNAME` if you use `www`) at the values Netlify shows you.
- GitHub Pages: add a `CNAME` file with `yasinskiy.se` (or configure the
  custom domain in repo settings), and point DNS at GitHub's IPs per
  their custom-domain docs.

Whichever host you pick, an EU-based edge/region is preferable given
the target audience, though all three of the above serve globally
from the edge regardless of where the origin sits.

## Local preview

No build step is needed — any static file server works, e.g.:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.
