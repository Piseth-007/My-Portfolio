import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative base ensures assets load properly on both root domains (Vercel/Render/Netlify)
  // and subpath deployments like GitHub Pages (https://piseth-007.github.io/My-Portfolio/)
  base: './',
  plugins: [react(), tailwindcss()],
});
