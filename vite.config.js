import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development, any request to /api/* is forwarded to the small Express
// server (server/index.js), which holds the AI API key. The key never reaches
// the browser.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:8787' },
  },
});
