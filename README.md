# Joynul — Backend Developer Portfolio

A responsive React + Vite portfolio inspired by the dark blue/purple glassmorphism mockup.

## Run locally

1. Install Node.js (18+ recommended).
2. Extract this project.
3. In the project folder, run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Customize before publishing

- Add an email address or more social links in `src/App.jsx` (only GitHub is linked for now).
- Update project repository links and descriptions in the `projects` array.
- Edit the `skills` list as your experience grows.
- Repos that are private will show a 404 to visitors; link a live site or Play Store page instead.
- The profile illustration is built with CSS, so no image assets are required.

## Deploy

The generated `dist/` folder can be deployed to Vercel, Netlify, GitHub Pages (with a Vite base path if needed), or any static hosting provider.
