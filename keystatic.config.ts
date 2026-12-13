import { config, fields, collection, singleton } from '@keystatic/core';

// 自动判断运行模式：
// - 本地开发默认使用 local 模式，直接读写项目中的 src/content/ 文件
// - 线上部署（Cloudflare Pages）配置 PUBLIC_KEYSTATIC_MODE=github 后启用 GitHub 在线后台
const isGitHubMode =
  import.meta.env.PUBLIC_KEYSTATIC_MODE === 'github' ||
  process.env.PUBLIC_KEYSTATIC_MODE === 'github';

const githubOwner =
  import.meta.env.PUBLIC_GITHUB_OWNER ||
  process.env.PUBLIC_GITHUB_OWNER ||
  'YOUR_GITHUB_OWNER';

const githubRepo =
  import.meta.env.PUBLIC_GITHUB_REPO ||
  process.env.PUBLIC_GITHUB_REPO ||
  'YOUR_GITHUB_REPO';

export default config({
  storage: isGitHubMode
    ? {
        kind: 'github',
        repo: {
          owner: githubOwner,
          name: githubRepo,
        },
      }
    : {
        kind: 'local',
      },

  ui: {
    brand: {
      name: '商家官网内容后台',
    },
    navigation: {
      商家主体与基础设置: ['merchant', 'home', 'about', 'contact'],
      业务内容管理: ['products', 'news', 'cases', 'videos'],
    },
  },

  singletons: {
    // =====================================================================
    // 【换商家主体核心入口】商家全局配置：换主体时 90% 的信息只需在这里改
    // =====================================================================
    merchant: singleton({
      label: '1. 商家主体全局配置',
      path: 'src/content/site/merchant',
      format: { data: 'json' },
      schema: {
        brandName: fields.text({
          label: '品牌招牌名（短名）',
          description: '显示在页头 Logo 旁与标题栏',
          validation: { isRequired: true },
        }),
        companyName: fields.text({
          label: '商家主体全称（工商注册名）',
          description: '显示在页脚版权声明、关于我们和联系我们页面',
          validation: { isRequired: true },
        }),
        tagline: fields.text({
          label: '品牌核心口号 / 副标题',
        }),
        logo: fields.image({
          label: '品牌 Logo',
          directory: 'public/images/brand',
          publicPath: '/images/brand/',
        }),
        primaryColor: fields.text({
          label: '品牌主色调（十六进制，如 #c8102e）',
          defaultValue: '#b91c1c',
        }),
        accentColor: fields.text({
          label: '品牌辅助色（十六进制，如 #d97706）',
          defaultValue: '#d97706',
        }),
        phone: fields.text({
          label: '联系电话',
          validation: { isRequired: true },
        }),
        address: fields.text({
          label: '商家地址',
          validation: { isRequired: true },
        }),
        icpNumber: fields.text({
          label: '备案号（如 湘ICP备xxxxxxxx号-1，无则留空）',
        }),
        copyrightYear: fields.text({
          label: '版权年份',
          defaultValue: '2026',
        }),
        seoTitle: fields.text({
          label: '首页 SEO 标题（Title）',
          validation: { isRequired: true },
        }),
        seoDescription: fields.text({
          label: '首页 SEO 描述（Description）',
          multiline: true,
        }),
        seoKeywords: fields.text({
          label: '首页 SEO 关键词（逗号分隔）',
        }),
        enableTranslate: fields.checkbox({
          label: '启用顶部多语言切换（translate.js 前端纯静态翻译）',
          defaultValue: true,
        }),
        regions: fields.array(
          fields.text({ label: '城市 / 区域名称' }),
          {
            label: '主营区域列表（自动生成页脚矩阵与 /area/[城市] SEO 分站页）',
            itemLabel: (props) => props.value || '未命名区域',
          }
        ),
      },
    }),

    home: singleton({
      label: '2. 首页内容配置',
      path: 'src/content/pages/home',
      format: { data: 'json' },
      schema: {
        banners: fields.array(
          fields.object({
            title: fields.text({ label: '主标题' }),
            subtitle: fields.text({ label: '副标题' }),
            image: fields.image({
              label: '轮播大图（建议 1920x680）',
              directory: 'public/images/banners',
              publicPath: '/images/banners/',
            }),
            linkUrl: fields.text({ label: '跳转链接（可选）', defaultValue: '/products' }),
            linkText: fields.text({ label: '按钮文字（可选）', defaultValue: '查看详情' }),
          }),
          {
            label: '首页 Banner 轮播图',
            itemLabel: (props) => props.fields.title.value || 'Banner 图',
          }
        ),
        introTitle: fields.text({ label: '公司介绍区块标题', defaultValue: '公司介绍' }),
        introSummary: fields.text({
          label: '公司简介正文',
          multiline: true,
        }),
        introImage: fields.image({
          label: '公司简介配图',
          directory: 'public/images/brand',
          publicPath: '/images/brand/',
        }),
        seoTags: fields.array(
          fields.text({ label: '关键词标签' }),
          {
            label: '简介底部关键词标签',
            itemLabel: (props) => props.value || '标签',
          }
        ),
      },
    }),

    about: singleton({
      label: '3. 关于我们页面',
      path: 'src/content/pages/about',
      format: { data: 'json' },
      schema: {
        pageTitle: fields.text({ label: '页面标题', defaultValue: '关于我们' }),
        subtitle: fields.text({ label: '副标题' }),
        coverImage: fields.image({
          label: '头图',
          directory: 'public/images/brand',
          publicPath: '/images/brand/',
        }),
        highlights: fields.array(
          fields.object({
            label: fields.text({ label: '亮点标题（如：深耕行业）' }),
            value: fields.text({ label: '数值/简述（如：15年+）' }),
          }),
          {
            label: '核心优势卡片（可选）',
            itemLabel: (props) =>
              `${props.fields.label.value || '优势'}: ${props.fields.value.value || ''}`,
          }
        ),
        body: fields.text({
          label: '详细介绍（支持 Markdown 语法）',
          multiline: true,
        }),
      },
    }),

    contact: singleton({
      label: '4. 联系我们页面（纯静态展示）',
      path: 'src/content/pages/contact',
      format: { data: 'json' },
      schema: {
        pageTitle: fields.text({ label: '页面标题', defaultValue: '联系我们' }),
        subtitle: fields.text({ label: '副标题', defaultValue: '欢迎来电或到店咨询洽谈' }),
        businessHours: fields.text({ label: '营业 / 服务时间', defaultValue: '周一至周日 09:00 - 21:00' }),
        email: fields.text({ label: '联系邮箱（可选）' }),
        wechatId: fields.text({ label: '微信号（可选）' }),
        wechatQr: fields.image({
          label: '微信二维码图片（可选）',
          directory: 'public/images/brand',
          publicPath: '/images/brand/',
        }),
        mapLink: fields.text({
          label: '地图导航链接（高德/百度/Google 地图分享链接，可选）',
        }),
        extraNote: fields.text({
          label: '补充说明（如交通路线、停车指引等）',
          multiline: true,
        }),
      },
    }),
  },

  collections: {
    products: collection({
      label: '产品服务',
      slugField: 'title',
      path: 'src/content/products/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: '产品/服务名称' } }),
        category: fields.text({ label: '分类名称', defaultValue: '招牌推荐' }),
        priceLabel: fields.text({ label: '参考价格/规格（可选，留空则不显示）' }),
        cover: fields.image({
          label: '产品封面图',
          directory: 'public/images/products',
          publicPath: '/images/products/',
        }),
        summary: fields.text({ label: '一句话卖点简介', multiline: true }),
        featured: fields.checkbox({ label: '在首页“产品服务”推荐展示', defaultValue: true }),
        sortOrder: fields.integer({ label: '排序权重（数字越小越靠前）', defaultValue: 10 }),
        body: fields.text({ label: '详细图文介绍（支持 Markdown）', multiline: true }),
      },
    }),

    news: collection({
      label: '新闻资讯',
      slugField: 'title',
      path: 'src/content/news/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: '新闻标题' } }),
        publishDate: fields.date({ label: '发布日期', validation: { isRequired: true } }),
        category: fields.text({ label: '资讯分类', defaultValue: '品牌动态' }),
        cover: fields.image({
          label: '封面图（可选）',
          directory: 'public/images/news',
          publicPath: '/images/news/',
        }),
        summary: fields.text({ label: '内容摘要', multiline: true }),
        body: fields.text({ label: '正文内容（支持 Markdown）', multiline: true }),
      },
    }),

    cases: collection({
      label: '案例展示',
      slugField: 'title',
      path: 'src/content/cases/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: '案例标题' } }),
        clientOrScene: fields.text({ label: '客户/场景标签', defaultValue: '精选案例' }),
        cover: fields.image({
          label: '案例封面图',
          directory: 'public/images/cases',
          publicPath: '/images/cases/',
        }),
        summary: fields.text({ label: '案例简述', multiline: true }),
        body: fields.text({ label: '案例详情（支持 Markdown）', multiline: true }),
      },
    }),

    videos: collection({
      label: '宣传视频',
      slugField: 'title',
      path: 'src/content/videos/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: '视频标题' } }),
        cover: fields.image({
          label: '视频封面图',
          directory: 'public/images/videos',
          publicPath: '/images/videos/',
        }),
        videoType: fields.select({
          label: '视频来源类型',
          options: [
            { label: '直链 MP4 / WebM 文件', value: 'mp4' },
            { label: '第三方嵌入链接（B站 / YouTube / 腾讯 iframe URL）', value: 'embed' },
          ],
          defaultValue: 'mp4',
        }),
        videoUrl: fields.text({
          label: '视频播放地址（MP4 直链或 iframe src 地址）',
          validation: { isRequired: true },
        }),
        duration: fields.text({ label: '时长标注（如 01:30，可选）' }),
        description: fields.text({ label: '视频简介', multiline: true }),
      },
    }),
  },
});
