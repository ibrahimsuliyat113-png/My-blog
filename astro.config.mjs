// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Update this to your production URL when you deploy.
  site: 'https://example.com',
  markdown: {
    shikiConfig: {
      // Themes for code blocks in light/dark. Astro renders both and CSS
      // swaps between them (see src/styles/global.css).
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
