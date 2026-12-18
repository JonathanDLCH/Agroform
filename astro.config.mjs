import { defineConfig } from 'astro/config';
import keystatic from '@keystatic/astro';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://www.agroform.com.mx',
  integrations: [react(), keystatic()],
  adapter: cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' }),
});