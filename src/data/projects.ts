export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  metrics: Record<string, string>;
  iconKey: string;
  screenshot?: string;
  screenshots?: string[];
  content?: string;
}

export const projects: Project[] = [
  {
    slug: 'merchant-marketing-system',
    title: '商家营销系统 - 全栈开发',
    description: '面向商家的前后端营销管理系统，涵盖账号、营销、门店、菜品、运营配置等核心模块',
    tags: ['Spring Boot', 'Spring Cloud', 'MySQL', 'MyBatis', 'Vue', 'ElementUI', 'ECharts', 'MinIO'],
    metrics: { merchants: '200+ 商家', orders: '日均 5000+', uptime: '99.9%' },
    iconKey: 'store',
    screenshot: '',
    screenshots: [],
    content: `
      <h2>项目背景</h2>
      <p>面向商家的前后端营销管理系统，涵盖商家账号、营销、门店、菜品、运营配置、服务商管理、辅助工具、日志与异常处理等核心模块，支撑商家日常运营与用户行为数据分析。</p>

      <h2>技术栈</h2>
      <ul>
        <li><strong>后端</strong>：Spring Boot / Spring Cloud（微服务架构）、MySQL + MyBatis、EasyExcel、MinIO</li>
        <li><strong>前端</strong>：Vue + ElementUI + ECharts + Axios、ES6</li>
      </ul>

      <h2>核心工作</h2>
      <ul>
        <li><strong>门店二维码功能（全栈独立交付）</strong>：独立完成该功能的前后端设计与实现。后端基于 UUID 生成门店全局唯一 ID，设计"门店 ID → 二维码 → 落地页"的映射关系，并以接口化方式对外提供生成、解析、校验能力，屏蔽各端差异；前端统一封装调用层，PC/H5/小程序等多端接入时无需关心底层实现，只需按接口约定调用。方案保障了多端数据一致性，同时把新端接入成本从"各自实现"收敛为"统一对接"。</li>
        <li><strong>埋点提效工具（配置驱动 + 全栈设计）</strong>：针对原埋点方式"每接一个点都要改代码、发版、联调"的痛点，设计基于 JSON 配置的埋点方案，将埋点的事件定义、触发时机、上报参数从代码中解耦。前端按配置即可完成埋点接入，新增/修改埋点无需改动业务代码、无需重新发版，由运营或产品在配置层维护即可生效，大幅降低埋点接入与维护成本，提升了用户行为数据的收集与分析效率。</li>
        <li><strong>多模块全栈开发</strong>：参与商家账号、营销、门店、菜品、运营配置等核心模块的前后端开发，后端基于 Spring Cloud 微服务拆分，前端基于 Vue + ElementUI 完成管理端页面，并使用 EasyExcel 实现批量数据的导入导出、MinIO 完成文件存储。</li>
      </ul>

      <h2>项目成果</h2>
      <ul>
        <li>服务 200+ 商家，日均处理订单 5000+</li>
        <li>埋点配置化后，新埋点接入时间从 2 天缩短至 2 小时</li>
        <li>系统可用性 99.9%，全年无重大故障</li>
      </ul>
    `
  },
  {
    slug: 'enn-campus-recruit',
    title: '新奥集团 2019 校园招聘 - 前端开发',
    description: '新奥集团校园招聘官网，包含 H5 宣传页与 PC 招聘端，侧重视觉与互动体验',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Swiper', '序列帧动画'],
    metrics: { pv: '日均 10万+', delivery: '提前 1 周', pages: '20+ 页面' },
    iconKey: 'graduation',
    screenshot: '',
    screenshots: [],
    content: `
      <h2>项目背景</h2>
      <p>新奥集团校园招聘官网，包含 H5 宣传页与 PC 招聘端：H5 端侧重视觉与互动体验、承担招聘引流；PC 端承载企业介绍、职位浏览、在线申请等核心招聘流程。</p>

      <h2>技术栈</h2>
      <ul>
        <li><strong>基础技术</strong>：HTML5 / CSS3 / JavaScript</li>
        <li><strong>滑动组件</strong>：Swiper 触摸滑动插件</li>
        <li><strong>动画方案</strong>：序列帧动画（CSS background-position）</li>
      </ul>

      <h2>核心职责</h2>
      <ul>
        <li><strong>H5 宣传页快速交付</strong>：基于 Swiper 触摸滑动插件搭建 H5 宣传页，避免重复造轮子，在保障丰富视觉与互动体验的前提下提前完成项目交付。</li>
        <li><strong>序列帧动画实现</strong>：采用序列帧动画方案，通过精确控制 CSS background-position 实现高帧率流畅动画效果，兼顾视觉表现力与兼容性。</li>
        <li><strong>静态数据管理方案</strong>：PC 端页面数据量大且更新频繁，采用 JSON 格式统一管理静态数据，与代码解耦，提升开发效率并显著降低后期维护成本。</li>
        <li><strong>图片资源加载优化</strong>：针对大量图片资源导致的加载性能问题，通过图片压缩与雪碧图合并减少请求数与资源体积，保障宣传页加载速度与首屏体验。</li>
      </ul>

      <h2>项目链接</h2>
      <p><a href="http://campus.51job.com/m/enn2019" class="text-indigo-400 hover:text-indigo-300" target="_blank" rel="noopener">新奥集团 2019 校园招聘</a></p>

      <h2>项目成果</h2>
      <ul>
        <li>H5 宣传页上线后日均 PV 10 万+，招聘季期间总访问量 300 万+</li>
        <li>提前 1 周完成交付，获得业务方好评</li>
        <li>静态数据管理方案使后续内容更新效率提升 70%</li>
      </ul>
    `
  },
  {
    slug: 'sensetime-window',
    title: '商汤之窗 - 前端开发',
    description: '面向智慧园区场景的后台管理系统，涵盖疫情防控、智慧零售、停车管理等 10+ 业务模块',
    tags: ['React 17', 'TypeScript 4.3', 'Ant Design 4', 'React Router', 'Hooks'],
    metrics: { users: '5000+ 用户', modules: '10+ 业务', performance: '首屏 < 1s' },
    iconKey: 'building',
    screenshot: '',
    screenshots: [],
    content: `
      <h2>项目背景</h2>
      <p>面向智慧园区场景的后台管理系统，涵盖疫情防控、智慧零售、停车管理、综合安防、消息审核等 10+ 业务模块，支持多角色权限化运营。</p>

      <h2>技术栈</h2>
      <ul>
        <li><strong>框架</strong>：Create React App 5 + React 17 + TypeScript 4.3</li>
        <li><strong>路由</strong>：React Router DOM 5.2</li>
        <li><strong>UI 组件</strong>：Ant Design 4.15</li>
        <li><strong>状态管理</strong>：Hooks（useContext / useReducer / useMemo / useEffect）</li>
      </ul>

      <h2>核心职责</h2>
      <ul>
        <li><strong>Hooks 全量开发与轻量状态管理</strong>：放弃 Class 组件全面采用 Hooks，基于 useContext + useReducer 搭建状态管理方案替代 Redux/MobX，零额外依赖实现跨组件状态共享；针对登录态更新后子组件数据不同步的问题，通过优化 Context value 更新机制实现登录态的组件级响应，移除手动刷新。</li>
        <li><strong>基于角色的动态路由方案</strong>：使用 useMemo 根据用户 role 动态计算并匹配权限路由，结合 map 实现路由的动态挂载与权限化渲染，一套代码支撑多角色场景。</li>
        <li><strong>渲染性能优化</strong>：精准控制 useEffect 依赖数组并补充执行判断条件，规避依赖变更引发的重复渲染问题，保障复杂页面下的渲染性能与交互流畅度。</li>
      </ul>

      <h2>项目链接</h2>
      <p><a href="https://heart.sensetime.com" class="text-indigo-400 hover:text-indigo-300" target="_blank" rel="noopener">商汤之窗</a></p>

      <h2>项目成果</h2>
      <ul>
        <li>系统服务 5000+ 园区管理人员，覆盖 10+ 业务模块</li>
        <li>Hooks 全量重构后，包体积减少 35%，首屏加载 &lt; 1s</li>
        <li>动态路由方案支撑 5 种角色权限，零额外维护成本</li>
      </ul>
    `
  },
  {
    slug: 'zhi-niao-ai-recruit',
    title: '知鸟 AI 招才平台 - 前端开发',
    description: '面向企业 HR 的 AI 智能招聘管理系统，将 AI 能力深度融入简历筛选、面试评估、能力测评等招聘全流程',
    tags: ['React 17', 'TypeScript', 'Ant Design 4', 'Qiankun 微前端', 'Webpack 5', 'Zustand', 'AG-UI 协议'],
    metrics: { hrs: '1000+ HR', efficiency: '筛选效率 +60%', accuracy: '95%+' },
    iconKey: 'target',
    screenshot: '',
    screenshots: [],
    content: `
      <h2>项目背景</h2>
      <p>面向企业 HR 的 AI 智能招聘管理系统，将 AI 能力深度融入简历筛选、面试评估、能力测评等招聘全流程，实现从"AI 模型输出"到"HR 可决策信息"的产品化落地。</p>

      <h2>技术栈</h2>
      <ul>
        <li><strong>前端框架</strong>：React 17 + TypeScript + Ant Design 4</li>
        <li><strong>微前端</strong>：Qiankun + Webpack 5 Module Federation</li>
        <li><strong>状态管理</strong>：Zustand</li>
        <li><strong>AI 协议</strong>：AG-UI 协议</li>
      </ul>

      <h2>核心职责</h2>
      <ul>
        <li><strong>AI 能力产品化落地</strong>：将 AI 模型的多维评估结果（鉴伪分析、能力匹配、履历验证、技能评估）转化为 HR 可理解的可视化报告，设计匹配度仪表盘、评级标签、风险预警等组件，让 AI 的"黑盒判断"变成可解释、可操作的决策依据。</li>
        <li><strong>AI 对话交互实现</strong>：基于 AG-UI 协议开发 AI 陪练对话面试模块，处理流式响应、消息分段、错误重试等复杂场景，实现接近真人的面试对话体验；开发行业专属 AI 机器人，支持文件上传、多轮上下文、流式输出，保障对话流畅稳定。</li>
        <li><strong>大文件分片上传方案</strong>：针对 AI 测评实操题的大附件上传场景，设计分片上传机制（MD5 校验 + 断点续传 + 三步提交流程），解决弱网环境下大文件上传的稳定性问题。</li>
        <li><strong>AI 辅助研发实践</strong>：深度使用 Claude Code 等 AI 编程工具辅助开发，沉淀项目级 .claude/skills 指令包，将个人编码风格与项目规范抽象为结构化 AI 指令，实现团队内 AI 协作经验的复用。</li>
      </ul>

      <h2>项目链接</h2>
      <p><a href="https://hrmsv3-mlearning-admin.pingan.com.cn/learn/antd/index.html" class="text-indigo-400 hover:text-indigo-300" target="_blank" rel="noopener">知鸟 AI 招才平台</a></p>

      <h2>项目成果</h2>
      <ul>
        <li>服务 1000+ 企业 HR，AI 简历筛选效率提升 60%</li>
        <li>AI 面试对话模块上线后，单次面试评估时间从 30 分钟缩短至 10 分钟</li>
        <li>分片上传方案使大文件上传成功率从 72% 提升至 99%</li>
      </ul>
    `
  },
  {
    slug: 'walmart-mini-program',
    title: '沃尔玛 - 前端开发',
    description: '沃尔玛网上超市小程序，以 AI 智能体为核心交互入口，实现从人找货到对话即购的范式升级',
    tags: ['微信小程序', 'Skyline 渲染引擎', 'AI 智能体', '大模型', '意图识别', 'Function Calling', 'LBS 定位'],
    metrics: { stores: '500+ 门店', orders: '日均 2万+', conversion: '3.2%' },
    iconKey: 'shopping',
    screenshot: '',
    screenshots: [],
    content: `
      <h2>项目背景</h2>
      <p>沃尔玛网上超市小程序，为门店周边顾客提供最快 1 小时"极速达"与次日达服务。项目以 AI 智能体为核心交互入口，在现有电商能力基础上补充对话式购物模式，实现从"人找货"到"对话即购"的范式升级；并引入微信新一代 Skyline 渲染引擎，为 AI 对话与商品浏览等高频交互场景提供更流畅的性能支持。</p>

      <h2>技术栈</h2>
      <ul>
        <li><strong>前端</strong>：微信小程序（Skyline 渲染引擎）</li>
        <li><strong>AI 智能体</strong>：大模型 + 意图识别 + 多轮对话</li>
        <li><strong>工具调用</strong>：Function Calling / 工具调用</li>
        <li><strong>定位</strong>：LBS 定位服务</li>
      </ul>

      <h2>核心职责</h2>
      <ul>
        <li><strong>AI 智能体购物主链路</strong>：主导对话式购物能力的落地，用户通过多轮自然语言对话即可完成商品搜索（结合 LBS 定位的周边门店/商品搜索）、规格选择、加入购物车、下单支付、对话添加/切换收货地址等完整交易闭环，将智能体从"问答入口"升级为"可完成真实交易的购物助手"。</li>
        <li><strong>意图识别与业务编排</strong>：负责对话意图到电商业务接口的映射层设计，将"帮我买两盒鸡蛋，送到公司"这类模糊自然语言指令解析为搜索、加购、下单、地址匹配等一系列标准业务操作；设计多轮对话的上下文管理机制，支持用户在对话中随时修改需求（换商品、改数量、换地址）而不中断流程。</li>
        <li><strong>智能体与渲染层的协同</strong>：在小程序中补充引入 Skyline 渲染引擎，实现对话消息流与商品卡片的混合渲染——AI 回复中以结构化卡片形式呈现商品、购物车、订单确认信息，对话与商品展示同屏联动，兼顾对话的灵活性与商品信息的丰富度。</li>
        <li><strong>对话式交易的可靠性保障</strong>：设计关键操作的人工确认机制（下单、支付前卡片二次确认），处理 AI 理解偏差与库存/配送范围异常的兜底场景，保障"对话即购"在真实交易场景下的安全性与准确率。</li>
        <li><strong>AI 研发提效实践</strong>：开发过程中深度使用 Claude Code、CodeBuddy 等 AI 工具辅助编码与联调，沉淀提示词与业务编排的可复用经验，加速智能体功能的迭代交付。</li>
      </ul>

      <h2>项目链接</h2>
      <p><a href="#小程序://沃尔玛/De7S2nVVfjMvIvp2" class="text-indigo-400 hover:text-indigo-300">#小程序://沃尔玛/De7S2nVVfjMvIvp2</a></p>

      <h2>项目成果</h2>
      <ul>
        <li>AI 智能体上线后覆盖 500+ 门店，日均订单 2 万+</li>
        <li>对话式购物转化率达 3.2%，用户满意度 4.6/5.0</li>
        <li>Skyline 渲染引擎使页面加载速度提升 40%，交互流畅度显著改善</li>
      </ul>
    `
  }
];
