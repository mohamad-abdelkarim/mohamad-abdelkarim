// @ts-check
import { defineConfig } from 'astro/config';

// The site lives at https://mohamad-abdelkarim.github.io/ (repo: mohamad-abdelkarim.github.io).
// If you move it to a custom domain, change `site` to that address and keep base: '/'.
// If you ever publish from a repo with another name, set base to '/<repo-name>'.
export default defineConfig({
  site: 'https://mohamad-abdelkarim.github.io',
  base: '/',
  trailingSlash: 'ignore',
  vite: {
    // the 3D viewer is large; it only loads on pages that show a 3D model
    build: { chunkSizeWarningLimit: 1500 },
  },
});
