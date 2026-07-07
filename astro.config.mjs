// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  // 'static' + adapter: pages are prerendered by default, and any page that
  // sets `export const prerender = false` is rendered live on each request.
  // Content pages do this so Sanity edits appear instantly, no redeploy.
  output: 'static',
  adapter: vercel(),
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
