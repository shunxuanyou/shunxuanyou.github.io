# AGENTS.md

本文件为 OpenCC (claude.ai/code) 在此代码库中工作时提供指导。

## 项目概述

王家辉的个人作品集网站（前端工程师，8 年经验）。使用 Astro 4.x + Tailwind CSS 构建。静态站点，采用暗色玻璃态设计风格。用途：求职、自由职业合作、展示 AI 应用开发能力。

## 常用命令

```bash
npm run dev      # 启动开发服务器 (http://localhost:4321)
npm run build    # 构建静态站点到 dist/ 目录 + 生成 sitemap
npm run preview  # 本地预览生产构建
```

需要 Node.js 20.x。使用 Astro 4.x（不能用 5.x，需要 Node 22+）。

## 架构

**数据驱动设计。** 所有内容存放在 TypeScript 数据文件中，页面导入并渲染它们。不要在 `.astro` 文件中硬编码内容。

```
src/
  config/site.ts       # 全局配置：姓名、导航链接、社交链接、SEO 关键词、简历 URL
  data/projects.ts     # 项目数据（9 个项目）：标题、描述、标签、指标、截图、内容（HTML）
  data/blog.ts         # 博客文章（6 篇）：标题、描述、标签、内容（HTML）、系列序号
  layouts/Layout.astro # 共享布局：导航栏、页脚、SEO meta 标签、移动端汉堡菜单
  pages/
    index.astro        # 首页：Hero 区、技能标签、精选项目（3 个）、CTA 板块
    about.astro        # 关于页：个人介绍、工作经历时间线、教育背景、AI 能力、技术理念
    contact.astro      # 联系页：邮箱/GitHub/微信卡片、二维码弹窗、简历下载
    blog/index.astro   # 博客列表，带系列序号标签
    blog/[slug].astro  # 博客详情，带上一篇/下一篇导航、代码块样式
    projects/index.astro  # 项目网格，支持截图展示
    projects/[slug].astro # 项目详情：Hero 卡片、截图板块、内容（HTML）
  styles/global.css    # Tailwind 导入 + 自定义组件（.glass-card、.gradient-text、.glow-button）
public/
  qrcode-wechat.svg           # 微信二维码（需替换为真实图片）
  qrcode-wechat-official.svg  # 微信公众号二维码（需替换为真实图片）
```

## 关键约定

- **项目数据**：`src/data/projects.ts` — 每个项目包含 `slug`、`title`、`description`、`tags`、`metrics`（3 个键值对用于卡片展示）、`iconKey`、`screenshots`（数组）、`content`（详情页 HTML 字符串）
- **博客数据**：`src/data/blog.ts` — 每篇文章有 `seriesOrder` 用于导航排序
- **站点配置**：`src/config/site.ts` — 导航、社交链接、SEO 的唯一数据源
- **图标映射**：`iconKey` 通过 `iconMap` 对象映射到 emoji（在使用它的页面中定义）
- **截图**：项目数据中的 `screenshots` 数组；空数组显示"暂无截图"占位符
- **简历**：站点配置中的 `resumeUrl`；空字符串隐藏下载按钮

## 已知限制

- `.astro` frontmatter 中的 emoji 字符会导致 esbuild 解析错误。只在模板 HTML 或数据 `.ts` 文件中保留 emoji。
- frontmatter 字符串中的 `|` 字符会被解析为 YAML 分隔符。使用 `-` 替代。
- Sitemap 由自定义 `generate-sitemap.js` 脚本生成（因版本不兼容未使用 @astrojs/sitemap 插件）。
- `robots.txt` 中的 sitemap 路径必须与实际文件名匹配（`sitemap.xml`，不是 `sitemap-index.xml`）。

## 添加内容

**新增项目**：在 `src/data/projects.ts` 的 `projects` 数组中添加条目，包含所有字段。创建对应的内容 HTML，包含以下章节：项目背景、技术栈、核心职责/工作、项目成果。

**新增博客文章**：在 `src/data/blog.ts` 的 `blogPosts` 数组中添加条目，包含 `seriesOrder` 用于导航。

**修改全站文本**：编辑 `src/config/site.ts`。

**修改设计令牌**：编辑 `src/styles/global.css`（组件类）或 `tailwind.config.mjs`（动画、颜色）。

## 部署

### GitHub Pages 部署

**1. 配置 base 路径**

在 `astro.config.mjs` 中设置 `base` 为仓库名：

```js
export default defineConfig({
  site: 'https://你的用户名.github.io',
  base: '/仓库名/',  // 例如 /mall_pc/
  // ...
});
```

**2. 创建 GitHub Actions 工作流**

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

**3. GitHub 仓库设置**

- Settings → Pages → Source 设为 "GitHub Actions"
- 确认仓库是 Public（免费版只支持公开仓库）
- Settings → Actions → General → 确认 "Read and write permissions" 已开启

**4. 自定义域名（可选）**

- 在域名服务商处添加 CNAME 记录，指向 `用户名.github.io`
- 在 `public/CNAME` 文件中写入自定义域名
- GitHub Pages 会自动配置 HTTPS

**5. 验证部署**

- 推送代码到 main 分支后，GitHub Actions 自动构建部署
- 访问 `https://用户名.github.io/仓库名/` 查看
- 检查所有页面、资源、链接是否正常
