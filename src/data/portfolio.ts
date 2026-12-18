export interface CaseStudy {
  id: string;
  slug: string;
  domain: string;
  scope: string;
  title: string;
  description: string;
  href: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  contextNote?: string;
  translatedFrom?: string;
  initials: string;
  name: string;
  linkedinUrl: string;
  role: string;
  company: string;
  companyUrl: string;
}

export const SITE_META = {
  title: "Karolina Kita - Senior Product Designer",
  description:
    "Senior Product Designer with 8+ years, mostly on B2B and enterprise platforms: UX research, complex workflows and token-based design systems. MSc in Psychology.",
  email: "karolina.kita.zg@gmail.com",
  linkedin: "https://www.linkedin.com/in/karolinakita",
  recommendationsUrl:
    "https://www.linkedin.com/in/karolinakita/details/recommendations",
  figmaUrl:
    "https://www.figma.com/design/U5ke9Li7uZq06u8VM2VMCB/%F0%9F%A6%86-Karolina-Kita-Branding?node-id=0-1&t=LIh4obQs6HKRR9oF-1",
  githubUrl: "https://github.com/karolinakita-ux/portfolio",
  changelogUrl:
    "https://github.com/karolinakita-ux/portfolio/blob/main/CHANGELOG.md",
  storybookUrl: "https://karolina.kita.company/storybook/",
  version: "5.23.2",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "ingestion-document-etl",
    slug: "ingestion-document-etl",
    domain: "数据平台",
    scope: "Ingestion · 文档 ETL",
    title: "Ingestion：文档 ETL 体验设计",
    description:
      "为数据平台的 Ingestion 模块设计文档 ETL 体验：在节点画布上完成合同解析、按类型分类与字段抽取入结构化表，配以文件级运行监控和人工复核的交接设计；另含 Visual Data Prep 的 Join 配置与 API 参数契约及 Try-it 验证。",
    href: "/work/ingestion-document-etl",
    imageAlt:
      "文档处理管道全景：合同 PDF 经解析与分类节点，分流至供货合同与服务合同两条分支，最终写入结构化数据表。",
  },
  {
    id: "data-governance",
    slug: "data-governance",
    domain: "数据平台",
    scope: "数据治理 · UX/UI",
    title: "Data Governance：企业级数据治理体验设计",
    description:
      "面向企业级数据治理场景的体验设计：平台级导航与信息架构、把系统识别建议转化为可完成人工决策的分类分级工作流、标准落标的检查配置与结果定位，以及沉淀可复用的组件模式。",
    href: "/work/data-governance",
    imageAlt:
      "数据治理概览工作台：展示数据资产、待复核与落标率统计，以及治理活动图表。",
  },
  {
    id: "erp",
    slug: "erp",
    domain: "企业内部系统",
    scope: "ERP · 交互设计提案",
    title: "ERP 管理系统体验改版",
    description:
      "接手一版未投入使用的 ERP demo，梳理 40+ 角色、30+ 子流程的业务与审批链路：以商机管理为主线，优化表单录入与表格检索效率、重构详情页信息层级，并沉淀组件库保证视觉、行为与认知一致。系统已上线并获 2021 年度优秀项目奖。",
    href: "/work/erp",
    imageAlt:
      "ERP 管理系统商机列表页：列表展示、高级搜索、自定义筛选与数据打标。",
  },
  {
    id: "visual-data-prep",
    slug: "visual-data-prep",
    domain: "数据平台",
    scope: "Visual Data Prep · 交互设计",
    title: "Visual Data Prep：可视化数据准备体验设计",
    description:
      "为数据工厂的可视化数据准备模块设计画布体验：以订单汇总任务为例，让用户在画布上理解数据依赖、配置算子并验证输出结果，覆盖节点摘要、字段跟随上游、输入输出对比预览，以及任务引导与中断恢复。",
    href: "/work/visual-data-prep",
    imageAlt:
      "数据画布：订单表经过筛选与聚合节点，形成地区销售额汇总。",
  },
  {
    id: "automotive-b2b",
    slug: "automotive-b2b",
    domain: "European Automotive B2B",
    scope: "Discovery, Research & Product Strategy",
    title: "Automotive B2B Marketplace Redesign",
    description:
      "Researched how dealers in 7 European markets buy used cars, audited the live platform and a coded prototype, and designed the buyer flows from basket to checkout. In testing, 6 UK dealers completed 91.6% of tasks.",
    href: "/work/automotive-b2b",
    imageAlt:
      "Automotive B2B marketplace dashboard, vehicle list and buyer checkout flow.",
  },
  {
    id: "project-planning",
    slug: "project-planning",
    domain: "B2B Enterprise SaaS",
    scope: "Design System & PrimeNG",
    title: "Project Planning & Cost Management Platform",
    description:
      "Designed a desktop platform for time tracking, meeting cost, project budgets and portfolio reporting, built on PrimeNG design tokens in Light and Dark mode. Mentored a UX intern and labelled every new piece of business logic as a proposal for client sign-off.",
    href: "/work/project-planning",
    imageAlt:
      "Project planning and cost management platform interface in dark mode.",
  },
  {
    id: "white-label-theme",
    slug: "white-label-theme",
    domain: "Enterprise Systems",
    scope: "Multi-Tenant Architecture & Accessibility",
    title: "Enterprise White-Label Theme Generator",
    description:
      "Designed a visual theme generator for non-technical users, with raw CSS kept as an advanced option. Text colour is picked by contrast so custom themes stay readable, and developers got clear rules for states like hover.",
    href: "/work/white-label-theme",
    imageAlt:
      "Enterprise white-label theme generator showing light and dark theme previews.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "stewart-wilson",
    quote:
      "Karolina has a strong, balanced skillset as a UX designer and was able to quickly build an understanding of our complex, enterprise product domain, delivering significant improvements to the user experience through her discovery, design and validation of new features, and her contributions to research, standards and the design system…",
    initials: "SW",
    name: "Stewart Wilson",
    linkedinUrl: "https://www.linkedin.com/in/stewart-wilson-ba92112a/",
    role: "UX Director",
    company: "Precisely",
    companyUrl: "https://www.linkedin.com/company/preciselydata/",
  },
  {
    id: "gavin-harvey",
    quote:
      "One of Karolina’s biggest strengths is her ability to understand complex problems, break them down and develop solutions to a very high standard. Her documentation was consistently outstanding, clearly capturing research findings, design thinking and the rationale behind decisions.",
    initials: "GH",
    name: "Gavin Harvey",
    linkedinUrl: "https://www.linkedin.com/in/gavin-harvey-design/",
    role: "Lead Product Designer",
    company: "Cox Automotive",
    companyUrl: "https://www.linkedin.com/company/cox-automotive-uk/",
  },
  {
    id: "weronika-dobrowolska",
    quote:
      "Karolina is an incredibly versatile UX/UI Designer whose background in psychology has always been a tremendous asset when shaping product strategies and understanding user needs. She combines strategic thinking with a keen eye for detail and has a deep understanding of design principles that she applies effortlessly in her work.",
    contextNote: "Worked together at GlobalLogic Poland",
    initials: "WD",
    name: "Weronika Dobrowolska",
    linkedinUrl: "https://www.linkedin.com/in/weronika-dobrowolska/",
    role: "Senior UX Designer",
    company: "DTP",
    companyUrl: "https://www.linkedin.com/company/dtp-poland/",
  },
  {
    id: "natalia-jeszke",
    quote:
      "What I particularly appreciated was her openness to discussions with developers. She was always willing to explain her thinking, answer questions, and explore different approaches to find the best solution.",
    contextNote: "Worked together at Programado",
    initials: "NJ",
    name: "Natalia Jeszke",
    linkedinUrl: "https://www.linkedin.com/in/natalia-jeszke/",
    role: "Frontend Developer",
    company: "Raiffeisen Tech Poland",
    companyUrl: "https://www.linkedin.com/company/raiffeisen-tech-poland/",
  },
  {
    id: "angelika-kuzbit",
    quote:
      "Karolina showed strong skills in design, analysis, and in creating and conducting research. Karolina has broad knowledge and skills that allow a creative, conscientious, precise and high-quality approach to every task she takes on.",
    translatedFrom: "Translated from Polish",
    contextNote: "Worked together at Cinkciarz.pl",
    initials: "AK",
    name: "Angelika Kuźbit",
    linkedinUrl: "https://www.linkedin.com/in/angelika-ku%C5%BAbit-81616a183/",
    role: "Psychologist",
    company: "Cinkciarz.pl",
    companyUrl: "https://www.linkedin.com/company/cinkciarz-pl/",
  },
];
