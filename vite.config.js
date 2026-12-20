import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The static build (GitHub Pages, Netlify, ...) uses relative paths so it works in any sub-folder.
export default defineConfig(({ mode }) => ({
  base: mode === 'static' ? './' : '/',
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:3001' } },
}));
