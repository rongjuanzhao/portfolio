export type Lang = "zh" | "en";

/** FAQ 答案的两种形态：纯段落，或“引言 + 角色/要点列表”。 */
export type FaqAnswer =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; intro: string; items: { label: string; text: string }[] };
export type FaqItemData = { question: string; answer: FaqAnswer };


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
      "我已经花了 9+ 年时间，主要在 B2B 和企业平台工作，把杂乱、数据密集的工作流程变成清晰、可用的数字产品。我有心理学背景，专注于人们实际如何思考和工作——将实践研究与工程师可以轻松构建的扎实设计系统结合起来。",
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
    "visual-data-prep": {
      domain: "数据平台",
      scope: "Visual Data Prep · 交互设计",
      title: "Visual Data Prep：可视化数据准备体验设计",
      description:
        "为数据工厂的可视化数据准备模块设计画布体验：以订单汇总任务为例，让用户在画布上理解数据依赖、配置算子并验证输出结果，覆盖节点摘要、字段跟随上游、输入输出对比预览，以及任务引导与中断恢复。",
      imageAlt:
        "数据画布：订单表经过筛选与聚合节点，形成地区销售额汇总。",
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
      "stewart-wilson": {
        role: "UX 总监",
        quote:
          "Karolina 作为 UX 设计师具备扎实而全面的能力，能够快速理解我们复杂的企业级产品领域，通过对新功能的探索、设计与验证，以及对研究、规范和设计系统的贡献，为用户体验带来了显著提升……",
      },
      "gavin-harvey": {
        role: "首席产品设计师",
        quote:
          "Karolina 最大的优势之一，是能够理解复杂问题、将其拆解，并以很高的标准提出解决方案。她的文档一直非常出色，清晰地记录了研究发现、设计思路以及决策背后的依据。",
      },
      "weronika-dobrowolska": {
        role: "资深 UX 设计师",
        contextNote: "曾于 GlobalLogic Poland 共事",
        quote:
          "Karolina 是一位非常多面的 UX/UI 设计师，她的心理学背景在制定产品策略和理解用户需求时始终是巨大的优势。她兼具战略思维和对细节的敏锐洞察，深刻理解设计原则，并能在工作中运用自如。",
      },
      "natalia-jeszke": {
        role: "前端开发工程师",
        contextNote: "曾于 Programado 共事",
        quote:
          "我特别欣赏的是她乐于与开发者讨论。她总是愿意解释自己的思路、回答问题，并探索不同的方案，以找到最佳的解决方式。",
      },
      "angelika-kuzbit": {
        role: "心理学家",
        contextNote: "曾于 Cinkciarz.pl 共事",
        translatedFrom: "译自波兰语",
        quote:
          "Karolina 在设计、分析以及研究和开展用户研究方面展现了出色的能力。她拥有广博的知识和技能，能够以富有创造力、认真、严谨且高质量的方式完成每一项任务。",
      },
    } as Record<string, { role: string; quote: string; contextNote?: string; translatedFrom?: string }>,
  },
  behindDesign: {
    title: "设计背后的思考",
    body: "我非常重视设计交付。组件与流程都带有清晰的状态、响应式布局和实用的文档说明，让开发者无需猜测页面应有的行为。",
    figma: "浏览 Figma 工作区",
    github: "在 GitHub 查看代码",
    storybook: "浏览 Storybook 组件库",
  },
  about: {
    breadcrumb: { home: "首页", current: "关于" },
    title: "为复杂软件设计清晰体验",
    intro1:
      "我是一名高级 UX 设计师。自 2017 年以来，我一直致力于把复杂的软件变成清晰、实用的工具，让人们真正乐于使用。熟悉 B 端设计方法，善于站在决策者、使用者、运维者等不同角色的角度理解需求；基于业务目标与用户认知开展设计，为企业降本、为员工提效；具有较强的逻辑思维与分析能力，擅长复杂业务流程的交互设计；同时善于沟通、责任心强，具备较强的团队协作意识与学习能力。",
    intro2:
      "近期参与智能数据治理平台 Astro 的体验设计：探索自然语言驱动的数据任务处理体验，围绕多 Agent 协同、任务编排及执行流程设计交互方案，关注任务计划展示、执行状态反馈、人机协同确认及异常纠正等关键体验环节。此外负责 ERP、工时系统等内部业务系统的交互与视觉设计，参与浙江农信数据分析系统、广州供电局数创平台等 20+ 客户数字化项目。",
    viewCv: "查看简历",
    exploreCases: "探索案例研究",
    principles: {
      title: "我的工作方式",
      intro: "好的软件应该让工作更轻松，而不是更难。以下是我在每个项目中坚持的几个原则：",
      items: [
        {
          title: "清晰优先",
          body: "复杂工具不必显得杂乱。我会组织好信息，让用户快速找到所需内容，而不是迷失在按钮和表格中。",
        },
        {
          title: "跳出理想路径思考",
          body: "真实场景充满边界情况。我总会为空状态、缓慢加载、超长列表和错误页面做设计，让应用在出问题时依然可靠。",
        },
        {
          title: "尽早与开发者沟通",
          body: "无法落地的设计毫无意义。我会尽早与工程师分享想法和草图，确保方案在代码层面切实可行。",
        },
      ],
    },
    portrait: { location: "常驻上海", role: "高级产品设计师" },
    career: {
      title: "职业经历",
      intro: "2015.07 — 至今",
      entries: [
        {
          period: "2018.09 — 至今",
          title: "星环科技（上海）股份有限公司",
          summary: "UX 设计师｜数据平台部 · 研发部",
          focus:
            "专注于大数据与云计算领域的企业级软件公司。长期负责企业级数据平台产品的用户体验设计，覆盖数据开发、数据治理、任务调度、数据资产管理、数据安全及备份恢复等业务领域。负责 TDS 平台多个核心组件的体验设计：Astro（智能数据处理与治理）、Workflow（工作流与任务调度）、Catalog（数据资产目录）、Governor（数据治理）、Backup（大数据备份与恢复）、Defensor（数据安全），承担功能结构梳理、交互流程设计、原型输出及 UI 设计。",
          skills: [
            "企业级 B2B 数据平台",
            "交互设计",
            "原型设计",
            "UI 设计",
            "多 Agent 交互",
            "复杂工作流",
            "设计交付",
          ],
        },
        {
          period: "2017.02 — 2018.08",
          title: "上海意视信息技术有限公司",
          summary: "UX 设计师｜产品研发部",
          focus:
            "负责 PC 端及移动端产品的用户体验设计：承担中后台管理系统及官方网站的交互与视觉设计，完成页面结构、功能布局及核心操作流程设计；负责微信小程序页面设计及「北京中维 APP」产品设计，覆盖移动端功能交互与界面视觉设计；配合产品及研发团队推进设计方案落地，保障产品体验与视觉呈现的一致性。",
          skills: [
            "中后台系统",
            "Web 设计",
            "小程序设计",
            "APP 设计",
            "交互与视觉",
          ],
        },
        {
          period: "2015.07 — 2016.12",
          title: "安徽天罡信息技术有限公司",
          summary: "美工设计 / 数据处理｜应用项目部",
          focus:
            "信息产业类公司，负责地理信息相关数据处理与整理，以及项目宣传海报、展架等平面视觉设计。",
          skills: ["地理信息数据", "平面设计", "海报 / 展架"],
        },
      ],
    },
    faq: {
      title: "我的思考与工作方式",
      intro: "关于我的设计方法、背景以及团队协作方式的一些常见问题。",
      items: [
        {
          question: "为什么你更关注案例研究，而不是视觉平台（如 Dribbble）？",
          answer: {
            kind: "paragraph",
            text: "企业级软件很难用一张静态视觉图讲清楚。我的大部分工作涉及保密的 B2B 工具、复杂表格、权限体系和业务流程，受保密协议约束。我更倾向于通过深入案例，讲清问题背景、真实约束以及每个设计决策背后的思考。",
          },
        },
        {
          question: "你如何与跨职能团队协作？",
          answer: {
            kind: "list",
            intro: "优秀的软件永远是团队协作的成果：",
            items: [
              {
                label: "产品经理",
                text: "尽早合作，理解业务目标、梳理需求优先级，并定义切实可行的交付阶段。",
              },
              {
                label: "前端开发",
                text: "紧密配合评估技术可行性、建设组件库、编写清晰的交接文档，让设计易于实现。",
              },
              {
                label: "QA 专家",
                text: "提供完整的状态说明、边界情况和可访问性规范（WCAG 2.1 AA），让测试顺畅、可预期。",
              },
            ],
          },
        },
        {
          question: "你最享受解决哪类问题？",
          answer: {
            kind: "paragraph",
            text: "我喜欢数据量大、逻辑复杂的项目，比如汽车行业平台、管理门户和金融工具。把混乱复杂的流程变成简单、可预期的工具，为使用者节省时间，是我最有成就感的部分。",
          },
        },
      ] as FaqItemData[],
    },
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
      "I have spent 9+ years, mostly on B2B and enterprise platforms, turning messy, data-heavy workflows into clear, usable digital products. With a background in psychology, I focus on how people actually think and work - combining practical research with solid design systems that engineers can easily build.",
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
    "visual-data-prep": {
      domain: "Data Platform",
      scope: "Visual Data Prep · Interaction Design",
      title: "Visual Data Prep: Visual Data Preparation Experience Design",
      description:
        "Designed the canvas experience for the Visual Data Prep module of the data factory: using an order-summary task to let users understand data dependencies, configure operators and validate outputs on one canvas - covering node summaries, fields inherited from upstream, side-by-side input/output previews, and task onboarding and interruption recovery.",
      imageAlt:
        "Data canvas: the orders table passes filter and aggregate nodes into a regional sales summary.",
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
      "stewart-wilson": {
        role: "UX Director",
        quote:
          "Karolina has a strong, balanced skillset as a UX designer and was able to quickly build an understanding of our complex, enterprise product domain, delivering significant improvements to the user experience through her discovery, design and validation of new features, and her contributions to research, standards and the design system…",
      },
      "gavin-harvey": {
        role: "Lead Product Designer",
        quote:
          "One of Karolina's biggest strengths is her ability to understand complex problems, break them down and develop solutions to a very high standard. Her documentation was consistently outstanding, clearly capturing research findings, design thinking and the rationale behind decisions.",
      },
      "weronika-dobrowolska": {
        role: "Senior UX Designer",
        contextNote: "Worked together at GlobalLogic Poland",
        quote:
          "Karolina is an incredibly versatile UX/UI Designer whose background in psychology has always been a tremendous asset when shaping product strategies and understanding user needs. She combines strategic thinking with a keen eye for detail and has a deep understanding of design principles that she applies effortlessly in her work.",
      },
      "natalia-jeszke": {
        role: "Frontend Developer",
        contextNote: "Worked together at Programado",
        quote:
          "What I particularly appreciated was her openness to discussions with developers. She was always willing to explain her thinking, answer questions, and explore different approaches to find the best solution.",
      },
      "angelika-kuzbit": {
        role: "Psychologist",
        contextNote: "Worked together at Cinkciarz.pl",
        translatedFrom: "Translated from Polish",
        quote:
          "Karolina showed strong skills in design, analysis, and in creating and conducting research. Karolina has broad knowledge and skills that allow a creative, conscientious, precise and high-quality approach to every task she takes on.",
      },
    } as Record<string, { role: string; quote: string; contextNote?: string; translatedFrom?: string }>,
  },
  behindDesign: {
    title: "Behind the Design",
    body: "I treat design handoff seriously. Components and flows are organised with clear states, responsive layouts, and practical documentation so developers don't have to guess how things should behave.",
    figma: "Explore the Figma Workspace",
    github: "Explore the Code on GitHub",
    storybook: "Explore the Storybook Library",
  },
  about: {
    breadcrumb: { home: "Home", current: "About" },
    title: "Designing Clarity for Complex Software",
    intro1:
      "I am a Senior UX Designer. Since 2017, I have been turning complicated software into clear, practical tools that people actually enjoy using. I am well-versed in B2B design methods and skilled at understanding requirements from the perspectives of different roles - decision-makers, end users and operations teams. I design around business goals and how users actually think, cutting costs for enterprises and boosting efficiency for employees. With strong logical thinking and analytical skills, I specialise in interaction design for complex business workflows. I communicate well, take ownership, and bring a strong sense of teamwork and continuous learning.",
    intro2:
      "Recently I have been part of the experience design of Astro, an intelligent data governance platform: exploring natural-language-driven data task processing, designing interactions around multi-Agent collaboration, task orchestration and execution flows, with attention to task plan presentation, execution status feedback, human-machine confirmation and error correction. I also handled the interaction and visual design of internal systems such as ERP and the timesheet system, and contributed to 20+ client digitalisation projects including the Zhejiang Rural Credit Union data analysis system and the Guangzhou Power Supply Bureau data innovation platform.",
    viewCv: "View CV",
    exploreCases: "Explore Case Studies",
    principles: {
      title: "How I Like to Work",
      intro:
        "Good software should make work easier, not harder. Here are a few simple principles I follow on every project:",
      items: [
        {
          title: "Clarity First",
          body: "Complex tools don't have to feel messy. I organise information so users can quickly find what they need without feeling lost in buttons and tables.",
        },
        {
          title: "Thinking Beyond the Happy Path",
          body: "Real life is full of edge cases. I always design for empty states, slow loading times, long lists, and error screens so the app stays helpful when things go wrong.",
        },
        {
          title: "Talking to Developers Early",
          body: "Great design means nothing if it cannot be built easily. I share early ideas and sketches with engineers to make sure our solutions make sense in code.",
        },
      ],
    },
    portrait: { location: "Based in Shanghai", role: "Senior Product Designer" },
    career: {
      title: "Career Progression",
      intro: "Jul 2015 — Present",
      entries: [
        {
          period: "Sep 2018 — Present",
          title: "Transwarp Technology (Shanghai) Co., Ltd.",
          summary: "UX Designer | Data Platform & R&D",
          focus:
            "An enterprise software company focused on big data and cloud computing. Led the user experience design of enterprise data platform products covering data development, data governance, task scheduling, data asset management, data security, and backup & recovery. Responsible for the experience design of core TDS platform components: Astro (intelligent data processing & governance), Workflow (workflow & task scheduling), Catalog (data asset catalogue), Governor (data governance), Backup (big data backup & recovery), and Defensor (data security) — covering feature structure, interaction flows, prototypes and UI design.",
          skills: [
            "Enterprise B2B Data Platform",
            "Interaction Design",
            "Prototyping",
            "UI Design",
            "Multi-Agent Interaction",
            "Complex Workflows",
            "Design Handoff",
          ],
        },
        {
          period: "Feb 2017 — Aug 2018",
          title: "Shanghai Yishi Information Technology Co., Ltd.",
          summary: "UX Designer | Product R&D",
          focus:
            "Designed user experiences for PC and mobile products: interaction and visual design for back-office management systems and the corporate website, covering page structure, functional layout and core task flows; designed WeChat mini-program pages and the Beijing Zhongwei app, covering mobile interaction and visual design; worked with product and engineering teams to land designs and keep the experience and visuals consistent.",
          skills: [
            "Back-office Systems",
            "Web Design",
            "Mini-program Design",
            "App Design",
            "Interaction & Visual",
          ],
        },
        {
          period: "Jul 2015 — Dec 2016",
          title: "Anhui Tiangang Information Technology Co., Ltd.",
          summary: "Graphic Design / Data Processing | Application Project Dept.",
          focus:
            "An information industry company. Handled geographic information data processing and organisation, plus graphic design for project posters and display stands.",
          skills: ["GIS Data", "Graphic Design", "Posters & Displays"],
        },
      ],
    },
    faq: {
      title: "How I Think & Work",
      intro:
        "A few common questions about my design approach, background, and how I collaborate with teams.",
      items: [
        {
          question:
            "Why Do You Focus on Case Studies Rather than Visual Platforms like Dribbble?",
          answer: {
            kind: "paragraph",
            text: "Enterprise software cannot be fully explained in a single static visual. Most of my work involves confidential B2B tools, detailed tables, permissions, and complex workflows covered by NDAs. I prefer sharing in-depth case studies that explain the problem, real constraints, and the reasoning behind each design decision.",
          },
        },
        {
          question: "How Do You Collaborate with Cross-Functional Teams?",
          answer: {
            kind: "list",
            intro: "Great software is always a team effort:",
            items: [
              {
                label: "Product Managers",
                text: "Partner early to understand business goals, prioritise requirements, and define realistic delivery phases.",
              },
              {
                label: "Frontend Developers",
                text: "Work closely on technical feasibility, component libraries, and clear handoff documentation so designs are straightforward to build.",
              },
              {
                label: "QA Specialists",
                text: "Provide clear states, edge cases, and accessibility guidelines (WCAG 2.1 AA) to make testing smooth and predictable.",
              },
            ],
          },
        },
        {
          question: "What Kinds of Problems Do You Enjoy Working On Most?",
          answer: {
            kind: "paragraph",
            text: "I enjoy projects with heavy data and complex logic, like automotive platforms, management portals, and financial tools. Turning messy, complicated workflows into simple, predictable tools that save people time is what I find most rewarding.",
          },
        },
      ] as FaqItemData[],
    },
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
