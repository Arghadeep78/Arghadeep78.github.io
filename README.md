# Arghadeep Ghosh — Portfolio

A static, dependency-free portfolio site. No build step, no framework — just
open `index.html` or drop the folder on any static host.

## Run locally

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

(Open `index.html` directly works too, but a local server is closer to production.)

## Structure

```
index.html            markup + all copy for hero/about/experience/awards/contact
assets/styles.css     design system (colors, layout, responsive, dark mode)
assets/main.js        project + skill data, scroll reveals, theme toggle, nav
assets/logo.svg       favicon
assets/images/        your photos — see assets/images/README.md
Arghadeep-Ghosh-Resume.pdf            linked from the "Résumé" button in the nav
```

## Editing content

- **Projects and skills** live in the `PROJECTS` and `SKILLS` arrays at the top
  of `assets/main.js`. Add an object to the array and the card renders itself.
- **Everything else** (hero text, experience, education, awards) is plain HTML
  in `index.html`, marked with `<!-- ============ SECTION ============ -->` comments.
- **Colors** are CSS custom properties in the `:root` block of `assets/styles.css`.
  The dark theme overrides them under `html[data-theme="dark"]`.

## Placeholders to fill in

Missing images fall back to styled placeholders that display the expected
file path, so nothing looks broken while you gather assets.

1. `assets/images/portrait.jpg` — hero photo (4:5, ~800×1000)
2. `assets/images/og-image.png` — social preview (1200×630)
3. `assets/images/projects/*.png` — project screenshots (16:9)

See `assets/images/README.md` for the full list.

Also worth updating when you have them:
- Live demo links — set `demo:` on any project in `assets/main.js` (currently `null`,
  which hides the button)
- The `og:url` / canonical domain in `index.html` (currently `arghadeep.dev`)
- The "Available for Summer 2027 internships" badge in the hero

## Deploying

Any static host works. For GitHub Pages: push the folder to a repo and enable
Pages on the root of the default branch.

## Notes

- Dark mode follows the OS setting and remembers a manual override in `localStorage`.
- Respects `prefers-reduced-motion` and includes a print stylesheet.

## Multi-page structure

`/` is the bento grid only. Each card links to its own page:

```
/            index.html            bento grid (the landing page)
/about/      about/index.html
/experience/ experience/index.html
/projects/   projects/index.html
/skills/     skills/index.html
/awards/     awards/index.html
/contact/    contact/index.html
```

### Editing pages

Pages are **generated** — don't edit `about/index.html` and friends directly,
since regenerating overwrites them. Edit the parts, then rebuild:

```bash
python3 .build/gen.py
```

- `.build/*.part` — the section bodies, plus the shared `head`, `nav`, `footer`
- `.build/gen.py` — page list, titles, meta descriptions, and assembly

Editing `.build/bento.part` changes the landing grid; `.build/about.part`
changes the About page, and so on. Projects and skills still come from the
data arrays in `assets/main.js`.
