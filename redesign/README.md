# Osagie Uduebor — React portfolio redesign

A separate React/Vite/Tailwind redesign of the portfolio. The existing static site in
`../public` is intentionally left untouched as a fallback.

## Run locally

```bash
cd redesign
npm install
npm run dev -- --port 8020
```

Open `http://localhost:8020/`. The app uses hash routes so it also works from a static
host without SPA rewrite rules.

```bash
npm run build
npm run preview -- --port 8020
```

## Included experience

- Editorial white/black responsive design with an original orbital particle hero.
- Liquid Glass React profile surface and affectUI action buttons.
- Magic UI discipline marquee and Motion route/card/modal transitions.
- NumberFlow statistics using the existing derived values.
- Project filtering, search, particle project studies, and accessible modal dismissal.
- dnd-kit project-card reordering with local persistence and arrow-key controls.
- About, research, skills, contact, scholarship, project-detail, and local admin routes.
- Reduced-motion handling and a token-free local profile editor.

See `REDESIGN_NOTICES.md` for the exact use of all nine reviewed repositories, including
the original alternatives for React Bits and Animate UI.

## Deployment status

This is a local redesign, not a Netlify deployment. The legacy `netlify.toml` and the
existing static site have not been changed. A separate deployment/configuration step is
required before the redesign appears at the live Netlify URL.

For a separate Netlify site, use `redesign/` as the base directory. Its included
`netlify.toml` runs `npm ci && npm run build` and publishes `dist/`.
