# Monu Dhakad — Portfolio

React + Vite portfolio site. No Tailwind, no UI kit — plain CSS with design tokens in `src/index.css`.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to vercel.com → **Add New Project** → import the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output dir `dist` — Vercel sets these automatically.
4. Click **Deploy**.

Or via CLI:

```bash
npm install -g vercel
vercel
```

## Editing content

- Projects: `src/components/Projects.jsx`
- Skills: `src/components/Stack.jsx`
- Résumé PDF: replace `public/Monu_Dhakad_Resume.pdf` (keep the filename, or update the links in `Navbar.jsx` and `Contact.jsx`)
- Colors/fonts: `src/index.css` (`:root` variables)
