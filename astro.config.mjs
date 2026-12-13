import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// =========================================================================
// 【换商家主体必改 #1】替换为新商家的正式域名（用于生成 sitemap-index.xml 和 SEO 规范链接）
// 也可直接在 Cloudflare Pages 环境变量中设置 SITE_URL，无需修改本文件。
// =========================================================================
const SITE_URL = process.env.SITE_URL || 'https://www.example-merchant.com';

export default defineConfig({
  site: SITE_URL,
  // Astro 5 默认 static 模式：所有前台展示页面 100% 静态预渲染为 HTML，
  // 仅 /keystatic 和 /api/keystatic 路由按需运行在 Cloudflare Pages Functions 上用于 GitHub OAuth。
  output: 'static',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
  integrations: [
    react(),
    keystatic(),
    sitemap({
      // 排除后台路由，防止搜索引擎收录 /keystatic
      filter: (page) => !page.includes('/keystatic'),
    }),
  ],
});
