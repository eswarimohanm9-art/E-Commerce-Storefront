import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// The `base` value must match the path the site is served from.
// Local development, Vercel and Netlify all use "/".
// For GitHub Pages, create a .env.production file containing:
//   VITE_BASE_PATH=/your-repository-name/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || '/',
    server: {
      port: 5173,
      open: false,
    },
    preview: {
      port: 4173,
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
    },
  };
});
