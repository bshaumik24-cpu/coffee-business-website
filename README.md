# Kimuahs Mada Coffee Collective — Website

A static, one-page website for **Kimuahs Mada Coffee Collective** *(temporary
brand name — see "Changing the brand name" below)*, an early-stage,
Panama-only specialty coffee sourcing company connecting traceable Panama
coffee lots with serious UAE buyers: specialty cafés, roasters, luxury
hotels, restaurants, private clubs, corporate gifting buyers, and private
collectors.

This is a plain HTML/CSS/JS site with no build step, no framework, and no
dependencies, built to run directly on GitHub Pages.

## Files

- `index.html` — all page content and structure
- `styles.css` — all styling (colors, type, layout, responsive rules)
- `script.js` — mobile nav toggle, footer year, and a temporary mailto-based
  contact form handler
- `README.md` — this file

## Previewing locally

You don't need a server for basic viewing — you can just open `index.html`
directly in a browser. For a closer-to-production preview (recommended,
since some browsers restrict things when opened via `file://`), run a
simple local server from this folder:

```bash
# Python 3
python3 -m http.server 8000

# or, if you have Node installed
npx serve .
```

Then visit `http://localhost:8000` in your browser.

## What to update before launch

1. **Contact email** — search both `index.html` and `script.js` for
   `hello@yourdomain.com` and replace every instance with your real email
   address.
2. **Brand name** — `Kimuahs Mada Coffee Collective` is a temporary name.
   It appears in `index.html` in the page `<title>`, meta description,
   header logo, hero copy, early-stage section, and footer, each marked
   with an HTML comment (`<!-- BRAND NAME -->`). Find-and-replace the exact
   string `Kimuahs Mada Coffee Collective` if you change it, and update the
   title of this README too.
3. **Contact form backend** — the form in the "Request a sourcing
   conversation" section has no backend (GitHub Pages only serves static
   files). Right now, submitting it opens the visitor's email client with a
   pre-filled message via a `mailto:` link (see the comment block above the
   `<form>` tag in `index.html` and the handler in `script.js`). If you want
   real form submissions later, connect a service like
   [Formspree](https://formspree.io) or [Netlify Forms](https://www.netlify.com/products/forms/)
   and update the `<form>` tag's `action` attribute accordingly.
4. **Imagery** — Phase 1 intentionally uses no photography; the hero and
   section backgrounds are CSS-only tonal gradients and textures. There's a
   comment above `.hero` in `styles.css` showing how to drop in a real photo
   later once you have rights-cleared imagery.
5. **Social links / phone number** — not included yet. Add them in the
   footer in `index.html` where marked, if/when available.

## Deploying to GitHub Pages

1. Commit and push these files to the `main` branch of this repository
   (see your GitHub Desktop workflow — stage the changed files, write a
   commit message, commit, then push).
2. On GitHub.com, go to the repository's **Settings → Pages**.
3. Under "Build and deployment", set **Source** to `Deploy from a branch`.
4. Set **Branch** to `main` and folder to `/ (root)`, then save.
5. GitHub will publish the site at a URL like
   `https://<your-username>.github.io/<repo-name>/` within a few minutes.

No build step is required — GitHub Pages serves `index.html`, `styles.css`,
and `script.js` directly as-is.
