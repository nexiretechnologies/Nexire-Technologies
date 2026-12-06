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

### Custom 404 page

Render automatically serves `404.html` (with a real 404 status) when it is in
the publish directory. Do **not** add a `/*` rewrite to it: that would return
status 200 for broken URLs ("soft 404s"), which hurts SEO.

### SEO and Google

Placeholders are already replaced with `https://nexire-technologies.onrender.com`.
Read **SEO-GUIDE.md** for the Google Search Console, Bing and Google Business
Profile steps, and the remaining items (verification code, form key, booking link).
