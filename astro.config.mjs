import { defineConfig } from 'astro/config';
import { BASE_PATH, SITE_URL } from './site.config.mjs';

export default defineConfig({ site: SITE_URL, base: BASE_PATH, trailingSlash: 'always', devToolbar: { enabled: false } });
