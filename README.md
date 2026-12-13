# Niche Blog Documentation

One-page documentation and step-by-step tutorials for the **Niche Blog** WordPress theme and the optional **Niche Blog PRO** plugin.

| | Version | Requires |
|---|---|---|
| **Niche Blog** theme (free) | 1.6.2 | WordPress 5.5+, PHP 7.4+ |
| **Niche Blog PRO** plugin | 1.0.2 | WordPress 5.8+, PHP 7.4+, Niche Blog 1.5.0+ active |

**Read the docs:** https://murshed.github.io/niche-blog-docs/

---

## What is Niche Blog?

Niche Blog is a clean, magazine-style theme for writers who want a fast, professional blog without a page builder or a stack of plugins.

- Card grid (1 to 4 columns) and list layouts
- Light, dark and auto skins, with a dark mode toggle for visitors
- Seven color profiles and a separate dark mode logo
- JSON-LD schema, meta descriptions, Open Graph and X cards
- 30 block patterns and full block editor support
- Speed options: deferred scripts, first-image priority, local fonts, minified assets
- WooCommerce styling, RTL and translation ready

## What is Niche Blog PRO?

A separate plugin that adds optional extras to the theme. On a new install **every feature starts off**, so activating it never changes how your site looks. You switch on only what you want.

- 60+ feature switches on a modern dashboard and in the Customizer
- Reading tools: breadcrumbs, table of contents, reading progress bar, code copy button
- 10 extra color profiles with light and dark palettes
- Header styles: glass, shrinking, auto-hiding, navigation position
- Button style per page type
- WebP or AVIF conversion for new uploads and long browser cache rules
- Newsletter box, cookie notice, follow box, post view counter
- WooCommerce shop extras: slide-out cart, quick view, badges and more
- Settings export, import and reset

---

## What the documentation covers

| Section | Topics |
|---|---|
| **Getting started** | Overview, requirements |
| **Theme** | Install (directory or zip), the Niche Blog dashboard, a section-by-section Customizer guide, menus and widgets, writing posts, block patterns, SEO and speed, WooCommerce, suggested plugins |
| **PRO plugin** | Install and activate, the PRO dashboard, feature groups, PRO options in the Customizer, tutorials, export, import and reset |
| **Help** | Troubleshooting, FAQ, support |

The page has a searchable sidebar, a dark mode toggle and a layout that works on phones.

---

## Repository layout

```
index.html        The finished page that GitHub Pages serves
template.html     Source of the page, with {{shot:name}} screenshot markers
build.py          Builds index.html from template.html
shots.json        List of screenshot names and captions
screenshots/      PNG screenshots, plus README.md with the exact file names
.nojekyll         Tells GitHub Pages to serve the files as they are
```

## Editing the docs

1. Edit `template.html`.
2. Run the build:
   ```bash
   python3 build.py
   ```
3. Commit `template.html` and the generated `index.html` together, then push to `main`.

Do not edit `index.html` by hand. It is overwritten on every build.

## Adding screenshots

Each screenshot has a fixed file name, listed in [`screenshots/README.md`](screenshots/README.md), for example `01-upload-theme.png` or `19-pro-dashboard.png`.

1. Save the PNG into `screenshots/` using that exact name.
2. Commit and push.

Until a file exists, the page shows a labelled placeholder in its place, so the docs are usable at any time.

**Tips:** capture at a desktop width of about 1400 px, crop to the relevant area, and keep each file under about 400 KB.

## Publishing with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Choose branch `main` and folder `/ (root)`, then save.

The site is then available at `https://murshed.github.io/niche-blog-docs/` after a minute or so.

---

## Links

- Developer: [Fahim Murshed](https://fahimm.com/)
- Niche Blog PRO: [fahimm.com/niche-blog](https://fahimm.com/niche-blog/)
- Contact: [fahimm.com/contact](https://fahimm.com/contact)
