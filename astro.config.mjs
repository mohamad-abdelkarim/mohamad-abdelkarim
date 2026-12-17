// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: the site lives at https://<username>.github.io/<repo-name>/
// If you rename the repo, change `base` to match.
// If you use a custom domain or a <username>.github.io repo, set base to '/'.
export default defineConfig({
  site: 'https://mohamad-abdelkarim.github.io',
  base: '/mohamad-abdelkarim',
  trailingSlash: 'ignore',
  vite: {
    // the 3D viewer is large; it only loads on pages that show a 3D model
    build: { chunkSizeWarningLimit: 1500 },
  },
});
