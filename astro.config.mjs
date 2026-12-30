// @ts-check
import { defineConfig } from 'astro/config';

// OpticAI Lab homepage — https://xiaoyunyuan.net (and https://work-submit.github.io)
export default defineConfig({
  site: 'https://xiaoyunyuan.net',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
