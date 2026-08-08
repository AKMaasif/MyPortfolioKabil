# Gapilakshan Dhamodharam — Engineering Portfolio

A responsive React + Vite portfolio website created from the supplied engineering CV and profile photo.

## Run locally

1. Install Node.js (LTS version recommended).
2. Open a terminal in this folder.
3. Run:

```bash
npm install
npm run dev
```

4. Vite will print a local URL such as `http://localhost:5173`.

## Production build

```bash
npm run build
```

The deployable website will be created in the `dist` folder.

## Deploy

You can deploy the project to Vercel, Netlify, GitHub Pages, Cloudflare Pages, or any static web host that supports Vite builds.

Typical build settings:
- Build command: `npm run build`
- Output directory: `dist`

## Main files to edit

- `src/App.jsx` — portfolio text, projects, contact details, navigation
- `src/styles.css` — complete visual design and responsive styling
- `public/profile.jpeg` — profile photograph
- `public/Gapilakshan_Dhamodharam_CV.pdf` — downloadable CV

## Notes

- The contact form is intentionally replaced by direct email/LinkedIn actions, so no backend is required.
- Referee contact information from the CV is not published on the website; it remains available in the downloadable CV.
