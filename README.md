# OSAGIE UDUEBOR — Professional Portfolio

A complete, static, high-performance portfolio site for **Osagie Peter Uduebor** —
multidisciplinary product builder, web developer, and technology researcher.

- **Stack:** Plain HTML + CSS + vanilla JS (no build step, fast, easy to maintain).
- **Motion:** locally vendored GSAP + ScrollTrigger + Lenis, Motion, NumberFlow, and bezier-easing, a continuous ambient black particle field, an X-inspired profile cover with a living particle map, and project-specific particle bubbles. Off-screen fields pause, and reduced-motion mode renders static fields. See `ANIMATION_LIBRARIES.md` for the nine-library review and easing choices, and `THIRD_PARTY_NOTICES.md` for licenses.
- **Art direction:** premium white editorial layouts with black typography, an X-inspired opening profile, black particle accents, and original abstract project artwork. Every project card expands into a particle study with its real status and project details; previews are illustrative system studies, not fake screenshots.
- **Interaction:** project bubbles support pointer and keyboard expansion, Escape/backdrop dismissal, focus return, filtering, and mobile layouts. The interface uses white backgrounds with black text and black motion graphics.
- **Data-driven:** projects, research, scholarships, and skills live in `public/assets/js/data/`.
- **Admin panel:** `admin.html` lets you edit your name, optional X handle, profile picture, bio, contact details, and links. The site accent is intentionally fixed to black.
  Edits persist via a Netlify serverless function + Netlify Blobs (free, no database).

## Local preview

```bash
cd public
python3 -m http.server 8000
# open http://localhost:8000
```

Use the HTTP server rather than opening `index.html` directly so the configuration and
animation assets load normally. In Arena, use the **Portfolio preview** live preview.

The admin panel works locally too: edits are saved to `localStorage` and merged on top
of `config.json`. On Netlify, edits are saved to a Blob and shared across visitors.

## Deploy to Netlify

**Option A — Git (recommended):**
1. Push this folder to a GitHub repository.
2. In Netlify: *Add new site → Import from Git*, choose the repo.
3. Build settings are read from `netlify.toml` automatically
   (Publish directory: `public`, Functions directory: `netlify/functions`).
4. Deploy.

**Option B — Drag & drop:**
1. Zip the `public/` folder.
2. In Netlify: *Sites → Drag and drop your site folder*.
   (Note: the admin save feature requires the function, so Option A is preferred.)

## Secure the admin panel

Set an environment variable in Netlify → Site settings → Environment variables:

```
ADMIN_TOKEN = a-long-random-secret-you-choose
```

Then open `https://your-site.netlify.app/admin.html`, enter that token, and edit.
Change the default `change-me-please` token before publishing.

## Editing content

- **Admin URL:** open `admin.html` from the site (the footer also links to **Admin**). In a local preview, use that footer link or `/admin.html` on your local server; after Netlify deployment use `https://your-site.netlify.app/admin.html`.
- **Contact information and images:** update your name, optional X handle, profile picture, optional banner/cover image, bio, location, email, and social links, then click **Save changes**. Local edits are stored in this browser only and do not require a token; live Netlify edits require the deployed function and `ADMIN_TOKEN`.
- **Projects, research, scholarships, skills:** edit the files in
  `public/assets/js/data/`. Each project uses a status of
  `Completed`, `In progress`, `Planned`, or `Exploratory`.
- **Global style:** `public/assets/css/styles.css` (accents, spacing, type scale).

## Project status legend

| Status | Meaning |
|--------|---------|
| Completed | Implemented and verified |
| In progress | Actively being developed |
| Planned | Defined but not yet implemented |
| Exploratory | Researched without a commitment to build |

No qualifications, clients, revenue, or opportunities are fabricated. Where evidence is
unavailable, the status reflects that honestly.
