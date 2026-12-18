export type Lang = "zh" | "en";

/**
 * Site copy for both languages. `zh` is the source of truth for the shape;
 * `en` must keep the same keys (enforced by the Dict type).
 */
const zh = {
  langToggle: {
    optionZh: "中",
    optionEn: "EN",
    label: "界面语言",
    ariaZh: "切换到中文",
    ariaEn: "Switch to English",
  },
  nav: {
    work: "工作",
    about: "关于",
    contact: "联系方式",
  },
  hero: {
    role: "高级产品设计师",
    title: "复杂企业软件的清晰度",
    intro:
      "我已经花了 8+ 年时间，主要在 B2B 和企业平台工作，把杂乱、数据密集的工作流程变成清晰、可用的数字产品。我有心理学背景，专注于人们实际如何思考和工作——将实践研究与工程师可以轻松构建的扎实设计系统结合起来。",
    explore: "探索案例研究",
    viewCv: "查看简历",
  },
  work: {
    title: "精选工作与案例研究",
    subtitle:
      "深入了解我如何处理复杂的 B2B 工作流、梳理密集的数据，并与产品团队协作解决实际业务问题。",
    ndaBefore: "由于保密要求和",
    ndaStrong: "保密协议（NDA）",
    ndaAfter:
      "的限制，案例中的客户名称、产品名称和敏感业务数据均已匿名化。专有流程的深入讲解可在面试中提供。",
    viewCase: "查看案例",
  },
  caseStudies: {
    "ingestion-document-etl": {
      domain: "数据平台",
      scope: "Ingestion · 文档 ETL",
      title: "Ingestion：文档 ETL 体验设计",
      description:
        "为数据平台的 Ingestion 模块设计文档 ETL 体验：在节点画布上完成合同解析、按类型分类与字段抽取入结构化表，配以文件级运行监控和人工复核的交接设计；另含 Visual Data Prep 的 Join 配置与 API 参数契约及 Try-it 验证。",
      imageAlt:
        "文档处理管道全景：合同 PDF 经解析与分类节点，分流至供货合同与服务合同两条分支，最终写入结构化数据表。",
    },
    "data-governance": {
      domain: "数据平台",
      scope: "数据治理 · UX/UI",
      title: "Data Governance：企业级数据治理体验设计",
      description:
        "面向企业级数据治理场景的体验设计：平台级导航与信息架构、把系统识别建议转化为可完成人工决策的分类分级工作流、标准落标的检查配置与结果定位，以及沉淀可复用的组件模式。",
      imageAlt:
        "数据治理概览工作台：展示数据资产、待复核与落标率统计，以及治理活动图表。",
    },
    "erp": {
      domain: "企业内部系统",
      scope: "ERP · 交互设计提案",
      title: "ERP 管理系统体验改版",
      description:
        "接手一版未投入使用的 ERP demo，梳理 40+ 角色、30+ 子流程的业务与审批链路：以商机管理为主线，优化表单录入与表格检索效率、重构详情页信息层级，并沉淀组件库保证视觉、行为与认知一致。系统已上线并获 2021 年度优秀项目奖。",
      imageAlt:
        "ERP 管理系统商机列表页：列表展示、高级搜索、自定义筛选与数据打标。",
    },
    "automotive-b2b": {
      domain: "欧洲汽车行业 B2B",
      scope: "需求探索 · 用户研究 · 产品策略",
      title: "Automotive B2B 二手车交易平台重设计",
      description:
        "研究了 7 个欧洲市场中经销商购买二手车的流程，对现有平台与可交互原型进行了审计，并设计了从加入购物车到结账的买家流程。测试中，6 位英国经销商完成了 91.6% 的任务。",
      imageAlt: "Automotive B2B 平台仪表盘、车辆列表与买家结账流程。",
    },
    "project-planning": {
      domain: "B2B 企业级 SaaS",
      scope: "设计系统 · PrimeNG",
      title: "项目规划与成本管理平台",
      description:
        "为一套桌面端平台设计工时记录、会议成本、项目预算与项目组合汇报功能，基于 PrimeNG 设计 token，支持明亮与暗色两种模式。期间指导了一名 UX 实习生，并将每条新业务逻辑标注为待客户确认的提案。",
      imageAlt: "项目规划与成本管理平台界面（暗色模式）。",
    },
    "white-label-theme": {
      domain: "企业级系统",
      scope: "多租户架构 · 无障碍",
      title: "企业级白标主题生成器",
      description:
        "为非技术用户设计可视化主题生成器，同时保留原始 CSS 作为高级选项。文字颜色根据对比度自动选择，确保自定义主题可读，并为悬停等状态制定了开发者可遵循的清晰规则。",
      imageAlt: "企业级白标主题生成器，展示明亮与暗色主题预览。",
    },
  },
  testimonials: {
    title: "来自合作者的评价",
    prev: "上一条推荐",
    next: "下一条推荐",
    readFull: "在 LinkedIn 查看完整推荐",
    rangeMulti: (start: number, end: number, total: number) =>
      `第 ${start} - ${end} 条 / 共 ${total} 条`,
    rangeSingle: (start: number, total: number) =>
      `第 ${start} 条 / 共 ${total} 条`,
    people: {
      "stewart-wilson": { role: "UX 总监" },
      "gavin-harvey": { role: "首席产品设计师" },
      "weronika-dobrowolska": {
        role: "资深 UX 设计师",
        contextNote: "曾于 GlobalLogic Poland 共事",
      },
      "natalia-jeszke": {
        role: "前端开发工程师",
        contextNote: "曾于 Programado 共事",
      },
      "angelika-kuzbit": {
        role: "心理学家",
        contextNote: "曾于 Cinkciarz.pl 共事",
        translatedFrom: "译自波兰语",
      },
    } as Record<string, { role: string; contextNote?: string; translatedFrom?: string }>,
  },
  behindDesign: {
    title: "设计背后的思考",
    body: "我非常重视设计交付。组件与流程都带有清晰的状态、响应式布局和实用的文档说明，让开发者无需猜测页面应有的行为。",
    figma: "浏览 Figma 工作区",
    github: "在 GitHub 查看代码",
    storybook: "浏览 Storybook 组件库",
  },
  footer: {
    explore: "探索",
    navWork: "工作",
    navAbout: "关于",
    navContact: "联系方式",
    navCv: "简历",
    contact: "联系方式",
    copyEmail: "复制邮箱地址",
    copied: "邮箱已复制",
    copiedTitle: "已复制！",
    rights: "© 2026 Karolina Kita | 保留所有权利 |",
    versionPrefix: "版本",
    builtWith: "使用 Figma 设计，借助 Claude AI 完成原型与开发",
    privacy: "隐私政策",
    accessibility: "无障碍说明",
  },
  backToTop: "回到顶部",
};

const en: typeof zh = {
  langToggle: {
    optionZh: "中",
    optionEn: "EN",
    label: "Interface language",
    ariaZh: "切换到中文",
    ariaEn: "Switch to English",
  },
  nav: {
    work: "Work",
    about: "About",
    contact: "Contact",
  },
  hero: {
    role: "Senior Product Designer",
    title: "Clarity for Complex Enterprise Software",
    intro:
      "I have spent 8+ years, mostly on B2B and enterprise platforms, turning messy, data-heavy workflows into clear, usable digital products. With a background in psychology, I focus on how people actually think and work - combining practical research with solid design systems that engineers can easily build.",
    explore: "Explore Case Studies",
    viewCv: "View CV",
  },
  work: {
    title: "Selected Work & Case Studies",
    subtitle:
      "A closer look at how I tackle complex B2B workflows, structure dense data, and collaborate with product teams to solve real business problems.",
    ndaBefore: "Due to confidentiality and ",
    ndaStrong: "NDAs",
    ndaAfter:
      ", client names, product names and sensitive business data in the case studies have been anonymised. In-depth walkthroughs of proprietary flows are available during interviews.",
    viewCase: "View Case Study",
  },
  caseStudies: {
    "ingestion-document-etl": {
      domain: "Data Platform",
      scope: "Ingestion · Document ETL",
      title: "Ingestion: Document ETL Experience Design",
      description:
        "Designed the document ETL experience for the data platform's Ingestion module: contract parsing, classification by type and field extraction into structured tables on a node canvas, with file-level run monitoring and a human-review handover; also covers Visual Data Prep Join configuration, API parameter contracts and Try-it validation.",
      imageAlt:
        "Panorama of the document processing pipeline: contract PDFs pass parsing and classification nodes, split into supplier and service contract branches, and land in structured data tables.",
    },
    "data-governance": {
      domain: "Data Platform",
      scope: "Data Governance · UX/UI",
      title: "Data Governance: Enterprise Experience Design",
      description:
        "Experience design for enterprise data governance: platform-level navigation and information architecture, a classification workflow that turns system-suggested labels into human decisions, check configuration and result location for standard adoption, and reusable component patterns.",
      imageAlt:
        "Data governance overview workspace showing data assets, pending reviews and adoption statistics, and governance activity charts.",
    },
    "erp": {
      domain: "Enterprise Internal System",
      scope: "ERP · Interaction Design Proposal",
      title: "ERP Management System Redesign",
      description:
        "Took over an unused ERP demo and restructured the business and approval flows behind 40+ roles and 30+ sub-processes: using opportunity management as the main thread, improved form input and table retrieval efficiency, rebuilt detail-page information hierarchy, and built a component library for visual, behavioural and cognitive consistency. The system went live and won a 2021 Excellent Project Award.",
      imageAlt:
        "ERP opportunity list page: list layout, advanced search, saved filters and data tagging.",
    },
    "automotive-b2b": {
      domain: "European Automotive B2B",
      scope: "Discovery, Research & Product Strategy",
      title: "Automotive B2B Marketplace Redesign",
      description:
        "Researched how dealers in 7 European markets buy used cars, audited the live platform and a coded prototype, and designed the buyer flows from basket to checkout. In testing, 6 UK dealers completed 91.6% of tasks.",
      imageAlt:
        "Automotive B2B marketplace dashboard, vehicle list and buyer checkout flow.",
    },
    "project-planning": {
      domain: "B2B Enterprise SaaS",
      scope: "Design System & PrimeNG",
      title: "Project Planning & Cost Management Platform",
      description:
        "Designed a desktop platform for time tracking, meeting cost, project budgets and portfolio reporting, built on PrimeNG design tokens in Light and Dark mode. Mentored a UX intern and labelled every new piece of business logic as a proposal for client sign-off.",
      imageAlt:
        "Project planning and cost management platform interface in dark mode.",
    },
    "white-label-theme": {
      domain: "Enterprise Systems",
      scope: "Multi-Tenant Architecture & Accessibility",
      title: "Enterprise White-Label Theme Generator",
      description:
        "Designed a visual theme generator for non-technical users, with raw CSS kept as an advanced option. Text colour is picked by contrast so custom themes stay readable, and developers got clear rules for states like hover.",
      imageAlt:
        "Enterprise white-label theme generator showing light and dark theme previews.",
    },
  },
  testimonials: {
    title: "Trusted by the People I Worked With",
    prev: "Previous recommendations",
    next: "Next recommendations",
    readFull: "Read the full recommendations on LinkedIn",
    rangeMulti: (start: number, end: number, total: number) =>
      `${start} - ${end} of ${total}`,
    rangeSingle: (start: number, total: number) => `${start} of ${total}`,
    people: {
      "stewart-wilson": { role: "UX Director" },
      "gavin-harvey": { role: "Lead Product Designer" },
      "weronika-dobrowolska": {
        role: "Senior UX Designer",
        contextNote: "Worked together at GlobalLogic Poland",
      },
      "natalia-jeszke": {
        role: "Frontend Developer",
        contextNote: "Worked together at Programado",
      },
      "angelika-kuzbit": {
        role: "Psychologist",
        contextNote: "Worked together at Cinkciarz.pl",
        translatedFrom: "Translated from Polish",
      },
    } as Record<string, { role: string; contextNote?: string; translatedFrom?: string }>,
  },
  behindDesign: {
    title: "Behind the Design",
    body: "I treat design handoff seriously. Components and flows are organised with clear states, responsive layouts, and practical documentation so developers don't have to guess how things should behave.",
    figma: "Explore the Figma Workspace",
    github: "Explore the Code on GitHub",
    storybook: "Explore the Storybook Library",
  },
  footer: {
    explore: "Explore",
    navWork: "Work",
    navAbout: "About",
    navContact: "Contact",
    navCv: "CV",
    contact: "Contact",
    copyEmail: "Copy email address",
    copied: "Email copied",
    copiedTitle: "Copied!",
    rights: "© 2026 Karolina Kita | All Rights Reserved |",
    versionPrefix: "Version",
    builtWith: "Designed in Figma, prototyped & built with Claude AI assistance",
    privacy: "Privacy",
    accessibility: "Accessibility",
  },
  backToTop: "Back to top",
};

export const STRINGS = { zh, en };
export type Dict = typeof zh;
