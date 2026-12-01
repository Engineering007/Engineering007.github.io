# Jacob Roohr portfolio site

Vite + React, static build, hash routing (works on GitHub Pages with no server config).

- `npm install` then `npm run dev` to work locally, `npm run build` to produce `dist/`.
- Home menu: `src/pages/Home.jsx`. Project list: `src/data/projects.js` (set `page: true` + `slug` to link a card to a detail page).
- Project pages: `src/pages/ProjectPage.jsx` renders content from `src/data/<project>.js`. Drop images in `public/images/` and set each gallery item's `src` (e.g. `images/bird.png`).
- Deploy: push to `main` on GitHub, then Settings > Pages > Source: GitHub Actions.
- Later 3D scroll effects: add `three` + `@react-three/fiber` + `@react-three/drei` (or GSAP ScrollTrigger). No restructuring needed.
