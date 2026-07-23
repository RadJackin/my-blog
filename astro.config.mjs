import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://my-blog.pages.dev',
  // 中文友好的 Markdown 配置
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
