# Leang Piseth — Interactive Web Developer Portfolio

Personal portfolio of **Leang Piseth**, Junior Web Developer & Year 3 Information Technology Engineering student at the Royal University of Phnom Penh (RUPP).

## Tech Stack
- **React 18** + **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion**
- **HTML5 Canvas** (Interactive gold-trail portrait & marching-squares topographic contours)
- **Lucide React**

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment Options (Already Configured)

### Option 1: Vercel (Recommended — Fastest)
1. Go to [vercel.com/new](https://vercel.com/new) and import `Piseth-007/My-Portfolio`.
2. Vercel automatically reads `vercel.json` (`npm install` -> `npm run build` -> `dist`).
3. Click **Deploy**.

### Option 2: GitHub Pages
1. Push the latest `main` branch to GitHub.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build and publish your site to `https://piseth-007.github.io/My-Portfolio/`.

### Option 3: Render (Static Site)
1. Go to [dashboard.render.com](https://dashboard.render.com) → **New → Static Site**.
2. Connect `Piseth-007/My-Portfolio`.
3. Set Build Command: `npm install && npm run build` and Publish Directory: `dist`.
