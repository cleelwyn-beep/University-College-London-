import { defineConfig } from 'vite';

// Relative base ensures assets resolve cleanly on GitHub Pages
// (https://<username>.github.io/<repo-name>/) as well as custom domains.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
  },
});
