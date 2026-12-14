import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';
import keystatic from '@keystatic/astro';

export default defineConfig({
  site: 'https://www.agroform.com.mx',
  adapter: cloudflare(),
  integrations: [react(), keystatic()],
});