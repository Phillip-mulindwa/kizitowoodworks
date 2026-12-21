// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL is set on the host once the domain is confirmed (see docs/DECISIONS.md).
export default defineConfig({
  site: /** @type {any} */ (globalThis).process?.env?.SITE_URL || undefined,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: { responsiveStyles: true },
});
