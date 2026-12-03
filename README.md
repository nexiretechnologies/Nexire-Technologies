# Nexire Technologies — Website

A fast, dependency-free marketing site for Nexire Technologies, a freelance
software studio in Pondicherry, India. Built with plain HTML, CSS and
JavaScript — no framework and no build step.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Homepage: services, industries, work, pricing, FAQ, contact form |
| `privacy.html` | Privacy policy (linked from the form and footer) |
| `404.html` | Custom "page not found" page (noindex; optional rewrite below) |
| `style.css` | All styling; the colour palette is defined at the top |
| `script.js` | Mobile menu, scroll effects, form validation, WhatsApp fallback |
| `assets/` | Logo, portrait, project previews, icons and share image |
| `render.yaml` | Render Blueprint: static site + security and cache headers |

## Editing the site

- **Text and sections:** edit `index.html` or `privacy.html`.
- **Colours and layout:** edit the design tokens at the top of `style.css`
  (`--accent`, `--ink`, surfaces, fonts and spacing).
- **Interactions:** edit `script.js` (menu, reveal animations, enquiry form).
- **Images:** replace files inside `assets/` and keep the same file names.

Search for `TODO` in `index.html` and `script.js` to find every placeholder
before launch.

## Local preview

From the project folder:

```bash
python -m http.server 5173
```

Then open `http://localhost:5173/`.

## Deploy on Render

This repository includes `render.yaml`, so Render can create the site as a
Blueprint. Manual setup works the same way:

1. Push the repository to GitHub.
2. In Render, choose **New → Static Site** and connect the repository.
3. **Build Command:** leave empty (there is nothing to build).
4. **Publish Directory:** `.` (the repository root).
5. Deploy. `render.yaml` applies the security headers and long-lived caching
   for `/assets/*`; they can also be entered by hand in the static site's
   **Headers** settings.

### Optional: use the custom 404 page

Render returns its own standard 404 for unknown paths. To show `404.html`
instead, add a rewrite rule in the dashboard under **Redirects/Rewrites**:

- **Source:** `/*`
- **Destination:** `/404.html`
- **Action:** Rewrite

The rule only applies to paths where no file exists, and `404.html` is marked
`noindex`, so it will not appear in search results.

### Before going live

Replace the `https://YOUR-SITE-HERE` placeholder with the real site origin
(no trailing slash) in:

- `index.html` — canonical, Open Graph/Twitter, and JSON-LD
- `privacy.html` — canonical
- `sitemap.xml` — both `<loc>` values
- `robots.txt` — the `Sitemap:` line

Then finish the remaining launch placeholders:

- `FORM_ACCESS_KEY` in `script.js` (Web3Forms). Until it is set, the form
  opens WhatsApp with the enquiry pre-filled.
- The Google Search Console verification meta tag in `index.html`.
- `BOOKING_URL` in `script.js` (until set, the "Book a free call" buttons
  stay hidden).
- Confirm the opening hours in the ProfessionalService JSON-LD.

No analytics scripts, cookies or tracking are used. Never commit access keys;
keep them in the code as the documented placeholder only.
