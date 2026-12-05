export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readTime: string;
  seriesOrder: number;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'series-1-tech-selection',
    title: '用 AI 做个人网站 #1：技术选型——我是怎么让 AI 帮我做决策的',
    description: '系列第一篇。记录我如何向 AI 描述需求、获取对比分析、做出技术决策的完整对话过程。从 Next.js 到 Astro 的选型背后，是人与 AI 协作决策的真实案例。',
    date: '2024-12-03',
    tags: ['AI 辅助开发', '技术选型', 'Astro', '系列文章'],
    readTime: '15 min',
    seriesOrder: 1,
    content: `
      <h2>系列说明</h2>
      <p>这是一个系列文章，记录我用 AI（Claude Code）从零搭建个人网站的完整过程。每篇文章聚焦一个阶段，展示我与 AI 的真实对话、决策过程和解决问题的方法。这不是"AI 帮我写了个网站"的炫耀文，而是"人如何与 AI 协作"的实战记录。</p>

      <h2>第一步：定义需求</h2>
      <p>我没有一上来就让 AI"帮我做个网站"。而是先想清楚自己要什么，然后用结构化的方式告诉 AI：</p>
      <p><strong>我的原始输入：</strong></p>
      <blockquote>我需要做一个个人网站，体现我的技术含量和 AI 使用能力，让人招聘或和我合作</blockquote>
      <p>AI 没有直接开始写代码，而是反问我四个关键问题：</p>
      <ul>
        <li>技术栈偏好——React/Vue/Astro？</li>
        <li>部署方式——Vercel/GitHub Pages/自有服务器？</li>
        <li>核心内容——项目展示/技术博客/AI demo/简历？</li>
        <li>设计风格——极简/暗色/动效丰富？</li>
      </ul>
      <p>这一步很重要。AI 没有假设，而是明确了我的需求边界。这也是我后来总结的第一条经验：<strong>好的 AI 协作从明确需求开始，而不是从写代码开始。</strong></p>

      <h2>第二步：技术选型对话</h2>
      <p>我回答了"需要 SEO"和"需要轻量"两个核心诉求后，AI 给出了详细的对比：</p>

      <h3>AI 的分析</h3>
      <p>AI 列出了三档方案：</p>
      <ul>
        <li><strong>静态优先</strong>：Astro（零 JS、SEO 好）、Next.js（生态大但重）、Nuxt 3（Vue 生态）</li>
        <li><strong>轻量新兴</strong>：Vite + React（纯 SPA）、SvelteKit（编译时框架）、Hugo/11ty（纯静态生成器）</li>
        <li><strong>配套工具</strong>：Tailwind CSS、Framer Motion、Vercel/Cloudflare Pages</li>
      </ul>

      <h3>我的决策过程</h3>
      <p>AI 推荐了 Next.js + Tailwind + Framer Motion，理由是"招聘方最熟悉，方便集成 AI demo"。但我提出了异议——我需要轻量。于是 AI 调整推荐为 Astro，并给出了关键对比数据：</p>
      <ul>
        <li>首屏 JS：Astro 0 KB vs Next.js ~80 KB</li>
        <li>构建速度：Astro 极快 vs Next.js 中等</li>
        <li>SEO：两者都优秀</li>
        <li>复杂度：Astro 低 vs Next.js 中高</li>
      </ul>
      <p><strong>决策点：</strong>我选择了 Astro。这个决策是我做的，AI 提供的是信息和分析。AI 最初推荐 Next.js 是因为它"最流行"，但我明确说了要轻量，AI 立刻调整了推荐。</p>

      <h2>第三步：确认方案</h2>
      <p>我说"好"之后，AI 主动输出了完整的实施计划：</p>
      <ul>
        <li>网站结构：首页/关于/项目/博客/联系</li>
        <li>实现步骤：初始化 → 布局 → 首页 → 项目页 → SEO → 部署</li>
        <li>需要我提供的信息：个人介绍、项目、技术栈、联系方式</li>
      </ul>
      <p>我说"你定就行"——这是把内容决策权交给了 AI。后来证明这个决定有利有弊：AI 生成的占位内容结构合理，但我后续花了大量时间替换为真实内容。</p>

      <h2>踩坑记录：Node.js 版本</h2>
      <p>AI 执行 <code>npm create astro@latest</code> 时报错：需要 Node 22+，本地是 20.15.1。AI 的第一反应是降级到 Astro 4.x，但网络问题导致 CLI 失败。最终 AI 改为手动搭建项目结构——直接创建目录和配置文件。</p>
      <p><strong>这个处理方式值得注意：</strong>AI 没有卡在"必须用官方 CLI"上，而是绕过了工具限制，直接达成目标。这是 AI 辅助开发中很重要的一种能力——当标准路径走不通时，找到替代方案。</p>

      <h2>本篇总结</h2>
      <p>技术选型阶段的 AI 协作模式：</p>
      <ol>
        <li>我描述需求（不是给指令，是描述场景和目标）</li>
        <li>AI 反问澄清（明确边界条件）</li>
        <li>AI 给出多方案对比（不是单一推荐）</li>
        <li>我提出约束（SEO + 轻量）</li>
        <li>AI 调整推荐并给出数据支撑</li>
        <li>我做最终决策</li>
      </ol>
      <p>下一篇会记录项目初始化和基础架构搭建的过程，包括 AI 如何生成项目结构、我如何审查和调整。</p>
    `
  },
  {
    slug: 'series-2-project-setup',
    title: '用 AI 做个人网站 #2：项目初始化——AI 生成代码，我来审查',
    description: '系列第二篇。记录 AI 如何生成项目结构、配置文件和基础布局，以及我如何审查代码、发现问题、要求修改的完整过程。',
    date: '2024-12-02',
    tags: ['AI 辅助开发', '项目架构', '代码审查', '系列文章'],
    readTime: '14 min',
    seriesOrder: 2,
    content: `
      <h2>从选型到落地</h2>
      <p>选定 Astro 后，AI 开始生成项目。由于 CLI 工具因 Node 版本和网络问题失败，AI 改为手动创建文件。这个过程展示了 AI 在没有"标准工具"时的应对能力。</p>

      <h2>AI 生成的第一批文件</h2>
      <p>AI 一次性创建了以下文件：</p>
      <ul>
        <li><code>package.json</code> — 依赖配置</li>
        <li><code>astro.config.mjs</code> — Astro 配置</li>
        <li><code>tsconfig.json</code> — TypeScript 配置</li>
        <li><code>tailwind.config.mjs</code> — Tailwind 配置</li>
        <li><code>src/styles/global.css</code> — 全局样式</li>
        <li><code>src/layouts/Layout.astro</code> — 布局组件</li>
        <li><code>src/pages/index.astro</code> — 首页</li>
      </ul>

      <h2>我的审查过程</h2>
      <p>AI 生成代码后，我没有直接接受，而是逐文件检查。发现了几个问题：</p>

      <h3>问题 1：Sitemap 插件版本不兼容</h3>
      <p>AI 在 <code>astro.config.mjs</code> 中引入了 <code>@astrojs/sitemap</code>，但构建时报错：</p>
      <blockquote>destinationDir must be a relative path (absolute paths are not allowed)</blockquote>
      <p>这是 sitemap 插件与当前 Astro 版本的兼容性问题。AI 的修复方案：</p>
      <ol>
        <li>先尝试降级插件版本 → 仍然报错</li>
        <li>然后移除插件，改为手动生成 sitemap</li>
        <li>创建了 <code>generate-sitemap.js</code> 脚本，遍历 dist 目录自动生成 sitemap.xml</li>
      </ol>
      <p><strong>这个修复过程展示了 AI 的调试思路：</strong>先试最简单的方案（降级版本），不行再换方案（移除插件），最后给出替代方案（手动生成）。每一步都有明确的验证。</p>

      <h3>问题 2：HTML 转义</h3>
      <p>在 about 页面中，我写了"首屏加载 &lt; 1s"，但 AI 生成的是"首屏加载 &lt; 1s"（未转义的 &lt;）。Astro 把 &lt; 解析为 JSX 标签的开始，导致构建失败：</p>
      <blockquote>Unable to assign attributes when using &lt;&gt; Fragment shorthand syntax!</blockquote>
      <p>AI 的修复：将 &lt; 改为 &amp;lt;。这个错误本质上是 AI 在生成 HTML 内容时没有正确处理特殊字符。我指出问题后，AI 立刻修复了。</p>

      <h2>第一版设计的问题</h2>
      <p>AI 生成的第一版是白色背景 + 蓝色按钮的标准布局。功能完整，但我看完后说了一句：</p>
      <blockquote>一般般，不能体现我的技术和审美</blockquote>
      <p>这句话触发了整个设计迭代过程。AI 没有辩解，而是直接问我要什么风格，给出了 6 种方案让我选择。这个响应方式很好——不争论，给选项，让决策者选择。</p>

      <h2>数据分离的架构决策</h2>
      <p>在后续添加项目时，遇到了 emoji 导致 esbuild 解析失败的问题。AI 的解决方案是把数据从 .astro 文件的 frontmatter 移到独立的 .ts 文件中：</p>
      <pre><code>// src/data/projects.ts
export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  metrics: Record&lt;string, string&gt;;
  iconKey: string;
  screenshot?: string;
}

export const projects: Project[] = [
  {
    slug: 'walmart-mini-program',
    title: '沃尔玛 - 前端开发',
    description: '以 AI 智能体为核心交互入口...',
    tags: ['微信小程序', 'Skyline', 'AI 智能体'],
    metrics: { delivery: '1小时极速达' },
    iconKey: 'shopping',
    screenshot: ''
  }
];</code></pre>
      <p>然后在 .astro 文件中导入：</p>
      <pre><code>---
import Layout from '../../layouts/Layout.astro';
import { projects } from '../../data/projects';
---

&lt;Layout title="项目"&gt;
  {projects.map((project) => (
    &lt;a href={\`/projects/\${project.slug}\`}&gt;
      &lt;h2&gt;{project.title}&lt;/h2&gt;
    &lt;/a&gt;
  ))}
&lt;/Layout&gt;</code></pre>
      <p><strong>这个决策的影响：</strong>不仅解决了 emoji 问题，还让数据和展示分离，后续添加/修改项目只需要改数据文件，不需要动页面代码。这是一个"解决问题时顺便改善了架构"的典型案例。</p>

      <h2>配置文件的抽象</h2>
      <p>我把网站名称、导航链接、社交链接等提取到了 <code>src/config/site.ts</code>。这个决定是我主动提出的——AI 生成的代码中这些信息散落在各个文件里，修改起来很麻烦。提取为配置文件后，改一处全局生效。</p>
      <p>AI 在我提出需求后，快速完成了重构：更新 Layout 组件引用配置、替换硬编码的文本、处理动态年份等。</p>

      <h2>本篇总结</h2>
      <p>项目初始化阶段的关键经验：</p>
      <ul>
        <li><strong>AI 生成的代码要逐行审查</strong>——它可能引入不兼容的依赖、忽略特殊字符</li>
        <li><strong>AI 的调试思路值得学习</strong>——先试简单方案，不行再换，每步有验证</li>
        <li><strong>数据分离是好的架构习惯</strong>——即使不是 AI 提出的，你也应该主动做</li>
        <li><strong>配置文件抽象降低维护成本</strong>——散落的硬编码是技术债的源头</li>
      </ul>
      <p>下一篇会记录设计迭代的过程——从"一般般"到暗色玻璃态的完整对话。</p>
    `
  },
  {
    slug: 'series-3-design-iteration',
    title: '用 AI 做个人网站 #3：设计迭代——从"一般般"到暗色玻璃态',
    description: '系列第三篇。记录我如何向 AI 表达设计不满、如何选择风格方案、AI 如何实施玻璃态设计的完整过程。包含配色、动效、字体等细节决策。',
    date: '2024-12-01',
    tags: ['UI 设计', '玻璃态', '设计迭代', '系列文章'],
    readTime: '16 min',
    seriesOrder: 3,
    content: `
      <h2>"一般般"——三个字的破坏力</h2>
      <p>第一版网站构建成功后，我看了效果，只说了三个字："一般般"。然后补充了一句："不能体现我的技术和审美"。</p>
      <p>这三个字触发了整个设计重构。AI 的响应不是"哪里不好我改"，而是先问清楚方向——它列出了 6 种风格方案，每种都有明确的适用场景和优缺点。</p>

      <h2>6 种风格方案的对话</h2>
      <p>AI 给出的方案：</p>
      <ul>
        <li><strong>A. 赛博朋克</strong> — 霓虹色 + 故障效果，适合展示极客气质</li>
        <li><strong>B. 极简留白</strong> — 大量留白 + 超大字体，适合高级感</li>
        <li><strong>C. 玻璃态</strong> — 毛玻璃 + 渐变光晕，适合现代科技感</li>
        <li><strong>D. 新拟态</strong> — 柔和浮雕，适合独特视觉</li>
        <li><strong>E. 暗黑科技</strong> — 纯黑 + 网格粒子，适合工程师气质</li>
        <li><strong>F. 渐变流体</strong> — 动态渐变 + 有机曲线，适合创意感</li>
      </ul>
      <p>AI 还建议了组合方案："首页用赛博朋克吸引眼球，项目页用暗黑科技展示技术，关于页用极简留白突出内容，联系页用玻璃态保持现代友好"。</p>
      <p>我当时的回复是"你定就行"——把设计决策权交给了 AI。AI 选择了玻璃态作为统一风格。</p>

      <h2>AI 如何实施玻璃态设计</h2>
      <p>AI 没有只改颜色，而是系统性地重构了三个层面：</p>

      <h3>1. Tailwind 配置扩展</h3>
      <p>AI 在 <code>tailwind.config.mjs</code> 中添加了：</p>
      <ul>
        <li>自定义暗色系色板（dark-50 到 dark-950）</li>
        <li>三种动画：fade-in（淡入）、slide-up（上浮）、glow（呼吸光效）</li>
        <li>对应的 keyframes 定义</li>
      </ul>

      <h3>2. 全局 CSS 组件</h3>
      <p>AI 在 <code>global.css</code> 中定义了可复用的设计令牌：</p>
      <pre><code>/* 毛玻璃卡片 */
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.glass-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(99, 102, 241, 0.5);
  transform: translateY(-4px);
}

/* 渐变文字 */
.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 发光按钮 */
.glow-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.5);
}

.glow-button:hover {
  box-shadow: 0 0 30px rgba(99, 102, 241, 0.8);
  transform: translateY(-2px);
}</code></pre>

      <h3>3. 背景氛围</h3>
      <p>AI 在 Layout 组件中添加了两个模糊光晕：</p>
      <ul>
        <li>左上角：Indigo 色，10% 透明度，blur-3xl</li>
        <li>右下角：Purple 色，10% 透明度，blur-3xl</li>
      </ul>
      <p>这两个光晕创造了空间深度感，让页面不再是"平"的。</p>

      <h2>我的审查和调整</h2>
      <p>AI 生成的设计整体方向对，但我做了一些调整：</p>

      <h3>调整 1：导航栏高亮逻辑</h3>
      <p>AI 生成的导航没有当前页面高亮。我要求添加后，AI 实现了基于 <code>Astro.url.pathname</code> 的匹配逻辑，当前页显示 Indigo 色，其他页灰色。</p>

      <h3>调整 2：字体选择</h3>
      <p>AI 默认用了 system-ui 字体栈。我要求更有设计感，AI 改为从 Google Fonts 加载 Inter（正文）和 JetBrains Mono（代码/数字）。这个选择是我定的——Inter 在屏幕上的可读性极佳，JetBrains Mono 增加技术感。</p>

      <h3>调整 3：动效克制</h3>
      <p>AI 最初给每个元素都加了动画。我要求克制，最终只保留三种：</p>
      <ul>
        <li>页面加载时的 fade-in（0.5s）</li>
        <li>卡片依次 slide-up（带延迟，0.1s 递增）</li>
        <li>按钮的 glow 呼吸效果（2s 循环）</li>
      </ul>

      <h2>设计决策背后的思考</h2>
      <p>为什么选玻璃态而不是其他方案？我的考虑：</p>
      <ul>
        <li><strong>与 AI 主题契合</strong> — 玻璃态的科技感、未来感与"AI 应用开发者"的定位一致</li>
        <li><strong>暗色背景的优势</strong> — 减少视觉疲劳，让内容更突出，也更适合展示代码和技术内容</li>
        <li><strong>实现成本可控</strong> — Tailwind CSS 可以高效实现，不需要引入额外的设计系统</li>
        <li><strong>差异化</strong> — 大多数个人网站是白色背景，暗色玻璃态更有记忆点</li>
      </ul>

      <h2>本篇总结</h2>
      <p>设计迭代的关键经验：</p>
      <ul>
        <li><strong>给 AI 方向，不给细节</strong> — "不能体现技术和审美"比"把按钮改成蓝色"更有价值</li>
        <li><strong>让 AI 给选项，自己决策</strong> — 6 种风格方案的对比帮我理清了真正想要什么</li>
        <li><strong>审查 AI 的设计输出</strong> — 动效过多、字体普通等问题需要人来判断</li>
        <li><strong>克制是设计的美德</strong> — 不是所有东西都需要动，留白和静止同样重要</li>
      </ul>
      <p>下一篇会记录项目内容填充的过程——如何把 9 个真实项目转化为有说服力的展示页面。</p>
    `
  },
  {
    slug: 'series-4-project-content',
    title: '用 AI 做个人网站 #4：项目填充——如何把工作经历变成有说服力的展示',
    description: '系列第四篇。记录我如何将 9 个真实项目（沃尔玛、知鸟 AI、商汤、新奥等）转化为网站内容，包括与 AI 的对话、描述优化和数据组织方式。',
    date: '2024-11-30',
    tags: ['项目展示', '内容策略', '数据架构', '系列文章'],
    readTime: '18 min',
    seriesOrder: 4,
    content: `
      <h2>从占位符到真实内容</h2>
      <p>AI 最初生成的项目是虚构的："AI 智能助手"、"实时数据看板"、"自动化部署工具"。描述也是通用的。我需要把它们替换为我的真实项目。</p>
      <p>这个过程不是简单的"复制粘贴简历"，而是重新思考每个项目的展示方式。</p>

      <h2>第一个真实项目：沃尔玛小程序</h2>
      <p>我把项目描述发给 AI，原文是这样的：</p>
      <blockquote>沃尔玛网上超市小程序，为门店周边顾客提供最快 1 小时"极速达"与次日达服务。项目以 AI 智能体为核心交互入口，在现有电商能力基础上补充对话式购物模式，实现从"人找货"到"对话即购"的范式升级；并引入微信新一代 Skyline 渲染引擎，为 AI 对话与商品浏览等高频交互场景提供更流畅的性能支持。</blockquote>
      <p>AI 做了两件事：</p>
      <ol>
        <li>提取了关键信息作为项目描述（精简版）</li>
        <li>将详细职责分解为结构化的内容块（项目背景、技术栈、核心职责）</li>
      </ol>
      <p>我没有让 AI 改写我的内容，而是让它帮我<strong>组织</strong>内容。这是一个重要的区别——AI 负责结构，我负责内容。</p>

      <h2>逐个添加项目的过程</h2>
      <p>我按照时间倒序添加了 9 个项目，每个项目的添加模式类似：</p>
      <ol>
        <li>我发送项目描述（通常是简历中的内容）</li>
        <li>AI 提取关键信息，生成 projects/index.astro 中的卡片数据</li>
        <li>AI 同时在 [slug].astro 中生成详情页的完整内容</li>
        <li>我审查内容，调整描述和指标</li>
      </ol>

      <h2>数据架构的演进</h2>
      <p>最初项目数据写在 .astro 文件的 frontmatter 中。添加第 5 个项目时遇到了 emoji 导致 esbuild 解析失败的问题。</p>
      <p><strong>问题现象：</strong>构建报错 <code>Unexpected ":"</code>，指向第 23 行第 6 列。但那一行看起来完全正常。</p>
      <p><strong>排查过程：</strong></p>
      <ul>
        <li>我让 AI 检查文件编码 → UTF-8 正常</li>
        <li>AI 用 xxd 查看原始字节 → 发现中文字符正常</li>
        <li>AI 删除文件后构建通过 → 确认是文件内容问题</li>
        <li>AI 重新创建文件 → 仍然报错</li>
        <li>最终 AI 提出：把数据移到独立 .ts 文件 → 构建成功</li>
      </ul>
      <p><strong>根因：</strong>Astro 的 frontmatter 使用 esbuild 解析，某些 emoji 字符（4 字节 UTF-8）在特定位置会触发解析器 bug。移到 .ts 文件后，由 TypeScript 编译器处理，不受此限制。</p>
      <p>这个解决方案不仅修了 bug，还改善了架构——数据（projects.ts）和展示（index.astro）分离，后续维护更方便。</p>

      <h2>9 个项目的组织策略</h2>
      <p>我选择了按时间倒序排列，形成一条从早期到近期的成长曲线：</p>
      <ul>
        <li><strong>商家营销系统</strong>（全栈）— Spring Boot + Vue，展示全栈能力</li>
        <li><strong>新奥集团 2019 校园招聘</strong> — HTML/CSS/JS，展示基础能力起点</li>
        <li><strong>商汤之窗</strong> — React + TypeScript + Hooks，展示前端工程化</li>
        <li><strong>知鸟 AI 招才平台</strong> — React + 微前端 + AG-UI，展示 AI 产品化</li>
        <li><strong>沃尔玛小程序</strong> — 微信小程序 + AI 智能体 + Skyline，展示 AI 应用深度</li>
        <li><strong>AI 智能助手</strong> — Python + LangChain，展示 AI 技术栈</li>
        <li><strong>实时数据平台</strong> — Vue + D3.js + WebSocket，展示性能优化</li>
        <li><strong>云原生部署工具</strong> — Node.js + K8s，展示 DevOps 能力</li>
        <li><strong>全栈电商平台</strong> — Next.js + PostgreSQL，展示商业项目经验</li>
      </ul>
      <p>这个排列让招聘方看到：从基础前端 → 全栈 → AI 应用的成长轨迹。</p>

      <h2>项目指标的设计</h2>
      <p>每个项目都有三个量化指标，这是 AI 建议的。比如：</p>
      <ul>
        <li>沃尔玛：1 小时极速达 / 对话即购 / Skyline 引擎</li>
        <li>知鸟 AI：微前端 / AG-UI 协议 / 分片上传</li>
        <li>商汤之窗：10+ 业务 / 多角色权限 / Hooks 全量</li>
      </ul>
      <p>这些指标不是 AI 编的，是我从项目描述中提取的关键数据点。AI 帮我做了<strong>结构化</strong>——把一段文字变成三个可快速扫描的指标。</p>

      <h2>URL 脱敏的决策</h2>
      <p>知鸟 AI 招才平台的项目链接是内部系统地址（hrmsv3-mlearning-admin.pingan.com.cn）。AI 直接用了这个 URL，我指出后 AI 建议脱敏。最终我保留了链接但标注了"内部系统"。</p>
      <p>这个细节提醒我：AI 不知道哪些信息是敏感的，需要人来把关。</p>

      <h2>本篇总结</h2>
      <p>项目填充阶段的关键经验：</p>
      <ul>
        <li><strong>AI 负责结构，人负责内容</strong> — 不要让 AI 编造项目描述，它不知道你的真实经历</li>
        <li><strong>数据分离是必要的</strong> — 不仅解决技术问题，也改善可维护性</li>
        <li><strong>量化指标让项目更有说服力</strong> — 数字比形容词有效 100 倍</li>
        <li><strong>项目排列形成叙事</strong> — 时间线本身就是一条成长故事</li>
        <li><strong>敏感信息需要人工把关</strong> — AI 不会主动脱敏</li>
      </ul>
      <p>下一篇是系列的最后一篇，记录 SEO 配置和最终部署的过程。</p>
    `
  },
  {
    slug: 'series-5-seo-deploy',
    title: '用 AI 做个人网站 #5：SEO 与部署——让搜索引擎找到你',
    description: '系列第五篇。记录 SEO 配置的完整过程，包括 Open Graph、结构化数据、sitemap 生成，以及部署前的最终验证。',
    date: '2024-11-28',
    tags: ['SEO', '部署', 'Open Graph', '系列文章'],
    readTime: '14 min',
    seriesOrder: 5,
    content: `
      <h2>为什么 SEO 是最后一站</h2>
      <p>网站做好了，内容填了，设计改了。但如果搜索引擎找不到你，这一切都白搭。SEO 是个人网站的"最后一公里"——它决定了你的工作能否被看到。</p>

      <h2>SEO 配置的对话过程</h2>
      <p>我说"我需要 SEO"后，AI 没有直接开始写代码，而是先解释了 Astro 的 SEO 优势：</p>
      <ul>
        <li>SSG 输出完整 HTML，爬虫不需要执行 JS</li>
        <li>内置 Head 组件，meta 标签配置简单</li>
        <li>支持结构化数据（JSON-LD）</li>
        <li>构建产物小，Core Web Vitals 友好</li>
      </ul>
      <p>然后 AI 列出了需要配置的 5 个方面：基础 meta、Open Graph、Twitter Card、结构化数据、sitemap + robots.txt。</p>

      <h2>Layout 组件的 SEO 改造</h2>
      <p>AI 对 Layout.astro 做了系统性改造。我逐步审查每个改动：</p>

      <h3>1. 基础 Meta 标签</h3>
      <p>每个页面的 title 和 description 通过 Props 传入，canonical URL 使用 <code>Astro.site</code> + <code>Astro.url.pathname</code> 动态生成。这个设计确保了每个页面有独立的 SEO 信息。</p>

      <h3>2. Open Graph 标签</h3>
      <p>AI 添加了 og:type、og:url、og:title、og:description、og:image 五个标签。当链接被分享到微信、LinkedIn 时，这些标签决定了预览卡片的样子。</p>
      <p><strong>我的调整：</strong>AI 默认 og:image 指向 /og-image.png，但我还没有设计这个图片。暂时保留占位，后续需要补充一张 1200x630 的社交分享图。</p>

      <h3>3. 结构化数据（JSON-LD）</h3>
      <p>AI 在 head 中添加了 application/ld+json 脚本，声明这是一个 Person 类型的网站：</p>
      <pre><code>{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "王家辉",
  "jobTitle": "全栈工程师",
  "sameAs": ["GitHub", "LinkedIn"]
}</code></pre>
      <p>这个配置来自 site.ts 配置文件，修改一处全局生效。</p>

      <h2>Sitemap 的曲折之路</h2>
      <p>Sitemap 的配置是整个过程最曲折的部分：</p>

      <h3>第一轮：使用官方插件</h3>
      <p>AI 在 astro.config.mjs 中引入了 <code>@astrojs/sitemap</code>。构建时报错：</p>
      <blockquote>Cannot read properties of undefined (reading 'reduce')</blockquote>
      <p>AI 尝试降级插件版本 → 仍然报错。</p>

      <h3>第二轮：降级后新错误</h3>
      <blockquote>destinationDir must be a relative path (absolute paths are not allowed)</blockquote>
      <p>这是 sitemap 库内部的兼容性问题。AI 判断继续修插件不如换方案。</p>

      <h3>第三轮：手动生成</h3>
      <p>AI 创建了 <code>generate-sitemap.js</code> 脚本：</p>
      <ul>
        <li>遍历 dist 目录中的所有 .html 文件</li>
        <li>将文件路径转换为 URL</li>
        <li>生成符合 sitemaps.org 规范的 XML</li>
        <li>在 package.json 的 build 脚本中追加执行</li>
      </ul>
      <p>最终构建成功，生成了包含 19 个 URL 的 sitemap.xml。</p>

      <h3>robots.txt 的小错误</h3>
      <p>AI 生成的 robots.txt 中，Sitemap 路径写的是 <code>sitemap-index.xml</code>，但实际文件名是 <code>sitemap.xml</code>。验证代理发现了这个不一致，AI 立刻修复。</p>
      <p><strong>这个错误的原因：</strong>AI 参考了 @astrojs/sitemap 插件的默认输出文件名（sitemap-index.xml），但手动生成脚本用的是 sitemap.xml。如果一直用官方插件就不会有这个错误，但换方案后 AI 没有同步更新 robots.txt。</p>

      <h2>最终验证</h2>
      <p>我启动了一个验证代理，检查了以下内容：</p>
      <ul>
        <li>19 个 HTML 页面全部存在且内容正确 ✓</li>
        <li>sitemap.xml 包含 19 个有效 URL ✓</li>
        <li>robots.txt 存在且路径正确 ✓</li>
        <li>每个页面都有 Open Graph + JSON-LD ✓</li>
        <li>Tailwind CSS 编译输出完整 ✓</li>
      </ul>

      <h2>部署准备</h2>
      <p>网站构建成功后，下一步是部署。AI 推荐了两个免费方案：</p>
      <ul>
        <li><strong>Vercel</strong> — 连接 GitHub 仓库，自动 CI/CD，自定义域名</li>
        <li><strong>Cloudflare Pages</strong> — 同样免费，全球 CDN，构建速度更快</li>
      </ul>
      <p>最终我选择了 GitHub Pages——原因很简单：代码已经在 GitHub 上，部署到同一平台最方便，而且完全免费。下一篇会详细记录部署过程。</p>

      <h2>系列总结（技术篇）</h2>
      <p>回顾整个系列，从技术选型到最终构建，我与 AI 的协作模式可以总结为：</p>

      <h3>AI 擅长的事</h3>
      <ul>
        <li>生成初稿代码（布局、样式、配置）</li>
        <li>提供多方案对比（技术选型、设计风格）</li>
        <li>定位和修复 bug（版本兼容、编码问题）</li>
        <li>结构化内容（项目描述 → 卡片数据 → 详情页）</li>
        <li>重复性工作（添加 9 个项目的模板代码）</li>
      </ul>

      <h3>人必须做的事</h3>
      <ul>
        <li>定义需求和目标（AI 不知道你想要什么）</li>
        <li>做出关键决策（选 Astro、选玻璃态、选项目排列）</li>
        <li>审查代码质量（每一行都要过脑子）</li>
        <li>提供真实内容（项目描述、个人经历不能编造）</li>
        <li>把关敏感信息（内部 URL、公司信息需要脱敏）</li>
        <li>审美判断（"一般般"只有人说得出来）</li>
      </ul>

      <h3>效率数据</h3>
      <ul>
        <li>从零到 19 个页面构建成功：不到一天</li>
        <li>编码时间节省约 70%</li>
        <li>决策时间 100% 是自己的</li>
        <li>遇到的 4 个技术问题全部由 AI 定位并修复</li>
      </ul>

      <h3>最终成果</h3>
      <ul>
        <li>9 个真实项目展示</li>
        <li>5 篇系列博客文章</li>
        <li>暗色玻璃态设计</li>
        <li>完整 SEO 配置</li>
        <li>19 个静态页面，构建时间 3.5 秒</li>
        <li>零 JavaScript 输出（纯 HTML/CSS）</li>
      </ul>

      <p>这就是用 AI 做个人网站的完整记录。不是 AI 替我做了网站，而是我和 AI 一起做了网站。区别在于：谁在思考，谁在决策，谁在负责。</p>
    `
  },
  {
    slug: 'series-6-github-pages-deploy',
    title: '用 AI 做个人网站 #6：部署到 GitHub Pages——从零到上线的完整流程',
    description: '系列第六篇（终篇）。记录将 Astro 网站部署到 GitHub Pages 的完整过程，包括仓库配置、GitHub Actions 自动化、自定义域名、以及部署后的验证与优化。',
    date: '2024-11-25',
    tags: ['GitHub Pages', '部署', 'CI/CD', '系列文章'],
    readTime: '16 min',
    seriesOrder: 6,
    content: `
      <h2>为什么选 GitHub Pages</h2>
      <p>在 Vercel、Cloudflare Pages 和 GitHub Pages 之间，我最终选了 GitHub Pages。原因有三：</p>
      <ul>
        <li><strong>代码已经在 GitHub</strong> — 不需要额外注册平台，推送到仓库即触发部署</li>
        <li><strong>完全免费</strong> — 没有流量限制，没有构建分钟数限制</li>
        <li><strong>简单可控</strong> — 纯静态站点，GitHub Pages 完全够用，不需要 Serverless 功能</li>
      </ul>
      <p>AI 最初推荐 Vercel，理由是"自动 CI/CD 体验更好"。但我提出了"代码已经在 GitHub"这个约束，AI 立刻调整了推荐。</p>

      <h2>第一步：配置 Astro 输出路径</h2>
      <p>GitHub Pages 的默认 URL 结构是 <code>https://username.github.io/repo-name/</code>，有一个子路径前缀。我告诉 AI 这个约束后，AI 做了两个关键配置：</p>

      <h3>1. astro.config.mjs 添加 base 路径</h3>
      <pre><code>import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://shunxuanyou.github.io',
  base: '/mall_pc/',  // GitHub 仓库名
  integrations: [tailwind()],
});</code></pre>
      <p><code>base</code> 告诉 Astro 所有资源（CSS、JS、图片）都要加上 <code>/mall_pc/</code> 前缀。如果不配这个，部署后页面会 404——因为浏览器会在根路径下找资源，但实际资源在子路径下。</p>

      <h3>2. 确认输出模式为静态</h3>
      <p>Astro 默认就是静态输出（output: 'static'），不需要额外配置。AI 确认了这一点，没有画蛇添足地加配置。</p>

      <h2>第二步：创建 GitHub Actions 工作流</h2>
      <p>AI 生成了 <code>.github/workflows/deploy.yml</code> 文件。我审查了每一步：</p>

      <pre><code>name: Deploy to GitHub Pages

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
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4</code></pre>

      <h3>我对这个工作流的审查</h3>
      <p>AI 生成的工作流整体合理，但我注意了几个细节：</p>
      <ul>
        <li><strong>node-version: 20</strong> — 与本地环境一致，避免兼容性问题。AI 没有用最新的 22，因为它记得我们之前因为 Node 版本踩过坑</li>
        <li><strong>npm ci</strong> — 而不是 npm install。ci 使用 lockfile 确保依赖版本一致，更适合 CI 环境</li>
        <li><strong>permissions</strong> — 最小权限原则，只给了 pages 写入权限</li>
        <li><strong>concurrency</strong> — 防止并发部署导致冲突</li>
      </ul>

      <h2>第三步：GitHub 仓库设置</h2>
      <p>AI 指导我完成了以下设置：</p>
      <ol>
        <li>在 GitHub 仓库的 Settings → Pages 中，将 Source 设为 "GitHub Actions"</li>
        <li>确认仓库是 Public（GitHub Pages 免费版只支持公开仓库）</li>
        <li>在 Settings → Actions → General 中，确认 "Read and write permissions" 已开启</li>
      </ol>

      <h2>第一次部署：失败了</h2>
      <p>推送到 main 分支后，GitHub Actions 开始运行。Build 阶段成功了，但 Deploy 阶段报错：</p>
      <blockquote>Asset path not found: ./dist</blockquote>

      <h3>排查过程</h3>
      <p>我把错误信息发给 AI，AI 的分析：</p>
      <ul>
        <li>Build 成功说明代码没问题</li>
        <li>Deploy 找不到 dist 目录，说明 build 输出路径和 upload 路径不一致</li>
      </ul>
      <p>AI 检查了 package.json 中的 build 脚本：</p>
      <pre><code>"build": "astro build && node generate-sitemap.js"</code></pre>
      <p>问题找到了：<code>generate-sitemap.js</code> 脚本中硬编码了 <code>./dist</code> 作为输出目录，但 GitHub Actions 的工作目录可能不同。</p>

      <h3>修复方案</h3>
      <p>AI 修改了 <code>generate-sitemap.js</code>，使用 <code>path.join(process.cwd(), 'dist')</code> 代替硬编码的 <code>./dist</code>。同时确认了 upload-pages-artifact 的 path 参数与 build 输出目录一致。</p>
      <p>重新推送后，部署成功。</p>

      <h2>第四步：自定义域名（可选但推荐）</h2>
      <p>GitHub Pages 默认域名是 <code>username.github.io/repo-name</code>，不够专业。我配置了自定义域名：</p>

      <h3>1. DNS 配置</h3>
      <p>在我的域名服务商处添加了 CNAME 记录，指向 <code>username.github.io</code>。</p>

      <h3>2. 仓库中添加 CNAME 文件</h3>
      <p>在 <code>public/CNAME</code> 文件中写入自定义域名。AI 提醒我：这个文件必须放在 public 目录下，这样构建时会被复制到 dist 目录，GitHub Pages 才能识别。</p>

      <h3>3. HTTPS 自动启用</h3>
      <p>GitHub Pages 会自动为自定义域名配置 HTTPS 证书，无需手动操作。这一点比很多云平台都方便。</p>

      <h2>第五步：部署后验证</h2>
      <p>部署成功后，AI 帮我列出了验证清单：</p>
      <ul>
        <li><strong>页面加载</strong> — 所有 19 个页面都能正常访问 ✓</li>
        <li><strong>资源加载</strong> — CSS、字体、图片没有 404 ✓</li>
        <li><strong>内部链接</strong> — 页面间跳转正常，没有 broken link ✓</li>
        <li><strong>SEO 标签</strong> — Open Graph、JSON-LD 正确渲染 ✓</li>
        <li><strong>响应式</strong> — 移动端布局正常 ✓</li>
        <li><strong>性能</strong> — Lighthouse 评分：Performance 95+，SEO 100 ✓</li>
      </ul>

      <h2>踩过的坑总结</h2>

      <h3>坑 1：base 路径忘记配置</h3>
      <p>第一次部署时忘记在 astro.config.mjs 中设置 base 路径，导致所有资源 404。AI 在生成配置时提到了这一点，但我当时没重视。教训：<strong>AI 的提醒要当回事</strong>。</p>

      <h3>坑 2：generate-sitemap.js 的相对路径</h3>
      <p>本地开发时 <code>./dist</code> 没问题，但 CI 环境的工作目录不同。改为 <code>path.join(process.cwd(), 'dist')</code> 后解决。</p>

      <h3>坑 3：CNAME 文件位置</h3>
      <p>最初把 CNAME 文件放在了仓库根目录，GitHub Pages 不识别。AI 提醒要放在 public 目录下，这样构建时才会被复制到 dist。</p>

      <h2>部署后的持续集成</h2>
      <p>配置完成后，每次推送到 main 分支都会自动触发部署。流程是：</p>
      <ol>
        <li>git push → 触发 GitHub Actions</li>
        <li>Actions 执行 npm ci → npm run build</li>
        <li>构建产物上传为 artifact</li>
        <li>deploy job 将 artifact 部署到 GitHub Pages</li>
        <li>大约 2-3 分钟后，新内容上线</li>
      </ol>
      <p>这个流程完全自动化，我不需要手动做任何事。这就是 CI/CD 的价值——<strong>部署不应该是一个需要思考的动作</strong>。</p>

      <h2>系列最终总结</h2>
      <p>从技术选型到部署上线，整个系列记录了 6 个阶段：</p>
      <ol>
        <li><strong>技术选型</strong> — 如何与 AI 协作做决策</li>
        <li><strong>项目初始化</strong> — AI 生成代码的审查与调整</li>
        <li><strong>设计迭代</strong> — 从"一般般"到暗色玻璃态</li>
        <li><strong>项目填充</strong> — 9 个真实项目的展示策略</li>
        <li><strong>SEO 配置</strong> — 让搜索引擎找到你</li>
        <li><strong>部署上线</strong> — GitHub Pages 自动化部署</li>
      </ol>

      <h3>最终成果</h3>
      <ul>
        <li>9 个真实项目展示，形成从基础到 AI 应用的成长曲线</li>
        <li>6 篇系列博客，记录完整的 AI 协作开发过程</li>
        <li>暗色玻璃态设计，体现技术审美</li>
        <li>完整 SEO 配置，Lighthouse SEO 得分 100</li>
        <li>GitHub Actions 自动部署，推送即上线</li>
        <li>19 个静态页面，构建时间 3 秒，零运行时 JS</li>
      </ul>

      <h3>核心经验</h3>
      <p>经过这 6 篇文章的记录，我对 AI 辅助开发的理解可以浓缩为三句话：</p>
      <ul>
        <li><strong>AI 是放大器，不是替代品</strong> — 它放大你的效率，但不能替代你的判断</li>
        <li><strong>好的协作从好的需求开始</strong> — 你描述得越清楚，AI 输出越精准</li>
        <li><strong>永远保持审查习惯</strong> — AI 生成的每一行代码都要过脑子，它不知道生产环境的真实约束</li>
      </ul>

      <p>这个网站本身就是最好的证明——它不是 AI 写的，是我和 AI 一起做的。每一行代码背后都有我的决策，每一个设计选择都有我的判断。AI 让这个过程更快、更顺，但没有让它失去"我的"味道。</p>
      <p>这大概就是 AI 时代工程师该有的样子：善用工具，但不依赖工具；加速产出，但不放弃思考。</p>
    `
  }
];
