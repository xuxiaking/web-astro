# 更换不同商家主体：标准操作清单（SOP）

本模板采用**每个商家独立一套代码仓库 + Cloudflare Pages 独立部署**的模式。
当你复制本模板为一个新商家建站时，只需严格按以下 **两步清单** 修改即可，无需改动任何页面组件逻辑。

---

## 第一步：代码与部署层（仅 4 处固定位置）

复制仓库后，先完成以下 4 个位置的替换：

| 序号 | 文件路径 / 位置 | 需要修改的内容 | 备注 |
| :--- | :--- | :--- | :--- |
| **1** | `astro.config.mjs`（或环境变量 `SITE_URL`） | 将 `SITE_URL` 改为新商家正式域名（如 `https://www.newbrand.com`） | 决定 `sitemap-index.xml` 中的 URL |
| **2** | `wrangler.toml` | 将 `name = "merchant-site-template"` 改为新商家项目名 | 仅限小写字母和短横线 |
| **3** | `public/robots.txt` 与 `public/favicon.svg` | 修改 `robots.txt` 最后一行的 `Sitemap:` 域名；替换 `favicon.svg` 为新商家浏览器小图标 | 静态公开文件 |
| **4** | Cloudflare Pages 环境变量（参考 `.env.example`） | 配置 `SITE_URL`、`PUBLIC_KEYSTATIC_MODE=github`、`PUBLIC_GITHUB_OWNER`、`PUBLIC_GITHUB_REPO` 以及 Keystatic GitHub OAuth 密钥 | 配好后在线后台 `/keystatic` 即刻生效 |

---

## 第二步：商家主体资料与业务内容（推荐直接在 `/keystatic` 后台操作）

完成第一步并部署（或本地执行 `npm run dev` 打开 `http://localhost:4321/keystatic`）后，**无需手改代码**，在可视化后台按顺序替换即可；如果需要批量脚本替换，对应的底层文件路径也已一一列明：

| 后台菜单名称 | 对应底层文件路径 | 更换商家主体时要改的内容 |
| :--- | :--- | :--- |
| **1. 商家主体全局配置** | `src/content/site/merchant.json` | 品牌招牌名、公司主体全称、Logo、主题主色/辅助色、联系电话、地址、备案号、SEO TDK、多语言开关、`主营区域`城市列表 |
| **2. 首页内容配置** | `src/content/pages/home.json` | 首页轮播图（图片/标题/链接）、公司简介文案与配图、底部 SEO 关键词标签 |
| **3. 关于我们页面** | `src/content/pages/about.json` | 页面头图、核心优势数据卡片、品牌详细介绍（Markdown） |
| **4. 联系我们页面** | `src/content/pages/contact.json` | 营业时间、邮箱、微信号、微信二维码图片、地图导航链接（纯静态展示，无表单） |
| **产品服务** | `src/content/products/*.json` | 删掉示例文件，录入新商家的产品/服务名称、分类、封面图与详情 |
| **新闻资讯** | `src/content/news/*.json` | 录入或删改公司动态、行业资讯 |
| **案例展示** | `src/content/cases/*.json` | 录入代表性客户案例或门店实景 |
| **宣传视频** | `src/content/videos/*.json` | 上传视频封面，填写 MP4 直链（建议放 Cloudflare R2）或 B站/YouTube iframe 嵌入地址 |

---

## 第三步：Cloudflare Pages 上线与 Keystatic 在线后台开启流程

1. 将修改后的新商家代码推送到新的独立 GitHub 仓库（支持私有仓库）。
2. 登录 **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**，选中该仓库：
   - **Framework preset**：`Astro`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
3. 在 **Settings → Environment variables** 中添加：
   - `SITE_URL` = `https://你的新域名`
   - `PUBLIC_KEYSTATIC_MODE` = `github`
   - `PUBLIC_GITHUB_OWNER` = `你的 GitHub 用户名或组织名`
   - `PUBLIC_GITHUB_REPO` = `新商家仓库名`
4. 触发一次部署后，在浏览器打开 `https://你的新域名/keystatic`：
   - 首次访问时，Keystatic 会自动引导你点击一次 **Create GitHub App**，并自动生成 `KEYSTATIC_GITHUB_CLIENT_ID`、`KEYSTATIC_GITHUB_CLIENT_SECRET` 和 `KEYSTATIC_SECRET`；
   - 将这三个密钥填回 Cloudflare Pages 的环境变量并重新部署一次；
   - 此后任何有该仓库权限的账号，访问 `https://你的新域名/keystatic` 登录 GitHub 后，即可在线修改所有文案与图片；点击 **Save** 自动 Commit 到 GitHub，Cloudflare Pages 约 30 秒内自动构建发布新版纯静态页面。
