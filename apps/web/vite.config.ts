import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

// Two entry points: index.html is the static marketing page (no React), app.html
// is the SPA. In production the API maps unknown GET paths to app.html; this
// plugin mirrors that in the dev server so /login works there too.
function spaFallback(): Plugin {
  return {
    name: 'veriq-spa-fallback',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? '/';
        if (url === '/login' || url.startsWith('/login?') || url.startsWith('/app')) req.url = '/app.html';
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), spaFallback()],
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        landing: resolve(import.meta.dirname, 'index.html'),
        app: resolve(import.meta.dirname, 'app.html'),
      },
    },
  },
});
