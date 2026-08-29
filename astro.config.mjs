import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // GitHub Pages 的仓库地址在部署前才能确定，先使用本地默认地址。
  // 部署到个人站点或绑定新域名时，再按 README 更新 site/base。
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [mdx(), sitemap()],
});
