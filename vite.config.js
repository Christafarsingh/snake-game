import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // Ensures relative assets pathing for offline webviews/Capacitor
  server: {
    port: 3000,
    host: true // Exposes the server on local IP for testing on mobile device easily
  },
  build: {
    outDir: 'dist',
    minify: 'esbuild',
    assetsInlineLimit: 1048576 // Inline assets to keep index.html and packaging minimal
  }
});
