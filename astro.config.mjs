import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

// Output statis. Halaman React dirender di server lalu dihidrasi sebagai island.
// format 'file' + trailingSlash 'never' menghasilkan /edukasi.html yang disajikan di /edukasi.
export default defineConfig({
  site: 'https://ri.lotmetrik.my.id',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  integrations: [react()],
  vite: {
    resolve: { alias: { '@': path.join(root, 'src') } },
  },
});
