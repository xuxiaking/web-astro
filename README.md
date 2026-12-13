# Astro 5 + Keystatic 无数据库商家展示官网模板

面向低频更新、固定内容宣传展示与多商家快速复刻场景的纯静态官网框架（部署于 Cloudflare Pages）。

## 核心特性

- **100% 纯静态前台 + 零数据库**：所有页面（首页、产品服务、新闻资讯、案例、宣传视频、关于我们、联系我们、主营区域 SEO 分站、网站地图）在构建期全量静态化，首屏极速、SEO 友好。
- **内置可视化管理后台（Keystatic）**：
  - 本地开发自动使用 `local` 模式（`http://localhost:4321/keystatic`），直接读写本地 JSON 与图片。
  - 线上部署切换 `github` 模式（`https://域名/keystatic`），通过 GitHub OAuth 登录后在线编辑，保存即自动 Commit 并触发 Cloudflare Pages 重新构建。
- **保留能力**：前端多语言切换（`translate.js`，后台一键开关）、页脚主营区域自动生成 `/area/[city]` SEO 分站、宣传视频弹窗播放（支持 MP4 / iframe）、纯静态联系我们展示页（无表单）。
- **已剔除冗余**：不包含任何 AI 在线客服浮窗。

## 快速本地启动

```bash
npm install
npm run dev
```

- 预览前台官网：`http://localhost:4321`
- 打开本地后台管理页：`http://localhost:4321/keystatic`

## 更换商家主体操作指南

请直接查阅根目录下的 **`MERCHANT_SWITCH_GUIDE.md`**，内含代码/部署层 4 处必改位置清单、后台字段对照表以及 Cloudflare Pages 完整上线步骤。
