import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { prerenderedRoutes } from './src/utils/seo.js';

const prerenderedRouteSet = new Set(prerenderedRoutes.filter((route) => route !== '/'));

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'serve-prerendered-routes',
      configurePreviewServer(server) {
        server.middlewares.use((request, _response, next) => {
          const requestUrl = new URL(request.url || '/', 'http://localhost');
          const route = requestUrl.pathname.replace(/\/+$/, '');
          if (prerenderedRouteSet.has(route)) {
            request.url = `${route}/index.html${requestUrl.search}`;
          }
          next();
        });
      },
    },
  ],
  build: {
    assetsInlineLimit: 4096,
  },
});
