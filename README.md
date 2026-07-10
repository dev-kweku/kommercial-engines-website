# Kommercial Engines — Website

A full, static, mobile-responsive website for Kommercial Engines (replacement
engines, Takoradi, Ghana). Built with plain HTML, CSS and JavaScript — no
build step, no framework, no server required to run it.

## What's included

```
kommercial-engines/
├── index.html            Home page
├── products.html          Full engine catalog with filters + search
├── about.html             Company story, values, sourcing process
├── warranty.html          Warranty & returns policy
├── faq.html                FAQ accordion (grouped by topic)
├── contact.html            Contact form + WhatsApp/phone/email + map
├── privacy-policy.html
├── 404.html                 Branded "page not found"
├── css/style.css            All styling (one file, uses CSS variables)
├── js/main.js                Nav, animations, filters, form handling
├── js/products-data.js       ⭐ Engine catalog data — edit this to add/remove stock
├── assets/logo.svg           Badge logo (used as favicon + throughout)
├── assets/engine-fan.svg      Spinning turbo graphic used in the hero
├── assets/blueprint-pattern.svg  Technical watermark background
├── robots.txt / sitemap.xml   Basic SEO plumbing
```

## Quick start

Double-click `index.html` to preview locally — everything works offline
except: Google Fonts (needs internet), the contact form (needs internet +
one-time activation, see below), and the Google Map embed on the Contact page.

For the most accurate preview, serve the folder instead of opening the file
directly (avoids any browser quirks with `file://` paths):

```bash
cd kommercial-engines
python3 -m http.server 8080
# then open http://localhost:8080
```

## The three things you'll actually want to edit

### 1. Add, remove or reprice engines
Open **`js/products-data.js`**. Each engine is one object in the `KE_PRODUCTS`
array — copy an existing entry, change the fields, save. It automatically
shows up in both the homepage "featured" strip (`popular: true`) and the full
`products.html` catalog, filters included.

### 2. WhatsApp number
The number lives in **one place**: `keWaLink()` inside `js/products-data.js`
(currently `233247999079`, i.e. 024 799 9079 in international format with no
leading zero). Change it there and every WhatsApp button/link on the site
updates automatically. Phone/`tel:` links are set individually in each page's
header and footer — search-and-replace `+233247999079` if the number changes.

### 3. Contact form delivery
The form on `contact.html` posts to `https://formsubmit.co/ajax/Kommercialengines@gmail.com`
— a free service that emails you each submission, no backend required.
**Important:** the first time a real submission is sent, FormSubmit emails
that inbox a one-time confirmation link that must be clicked to activate
delivery. Do a test submission after publishing and check that inbox.
If you'd rather use a different form backend (Formspree, Getform, your own
API), just change the form's `action` attribute in `contact.html`.

## Design notes

- **Logo & background**: recreated as scalable SVG (`assets/logo.svg`,
  `assets/blueprint-pattern.svg`) from your letterhead artwork, so they stay
  crisp at any size and can be recolored by editing the SVG directly.
- **Spinning engine animation**: `assets/engine-fan.svg` is a turbo/fan
  illustration rotated continuously via CSS (`@keyframes spin-fast` in
  `style.css`) — this is the "engine spinning at high velocity" element in
  the hero. Adjust the speed by changing the `0.9s` duration on `#turbo-blades`.
- **Colors, fonts, spacing**: all defined once as CSS custom properties at
  the top of `css/style.css` (`:root { ... }`) — change a value there and it
  updates sitewide.
- **Product photos**: cards currently use a simple line-art engine icon
  (generated in code, no stock photos) rather than real product photography,
  to avoid shipping placeholder images that look like real photos. Swap in
  real photos of your actual stock by replacing the icon markup in
  `.p-card__media` (see `productCard()` in `js/main.js`) with an `<img>` tag.
- **Testimonials & "why mechanics trust us" video**: the three testimonials
  on the homepage and the video thumbnail in the "Why Choose Us" section are
  placeholder content — swap in real customer quotes and an actual video
  (YouTube/Vimeo embed, or your own MP4) before launch.

## Deploying it

Any static host works, since there's no server-side code:

- **Netlify / Vercel**: drag-and-drop the folder (or connect a GitHub repo) —
  live in under a minute, free tier is enough for this site.
- **GitHub Pages**: push the folder to a repo, enable Pages in settings.
- **Traditional cPanel/shared hosting**: upload everything via FTP into
  `public_html`.

Before going live, update the placeholder domain
`https://www.kommercialengines.com.gh/` in each page's `<link rel="canonical">`
tag, in `robots.txt`, and in `sitemap.xml` to your real domain.

## Accessibility & performance

- Semantic landmarks, skip-to-content link, visible focus states, alt text
  on informative images, `aria-current`/`aria-expanded` on nav and accordion.
- Respects `prefers-reduced-motion` (animations disable automatically).
- No build tooling and no heavy JS framework — pages are lightweight and
  load fast even on slower mobile connections.
