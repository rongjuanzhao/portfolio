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
    id: "smart-ticket",
    slug: "smart-ticket",
    domain: "Public Mobility",
    scope: "B2C Mobile & B2B Operations",
    title: "Smart Ticket: Mobile Ticketing & Transit Operations",
    description:
      "Rebuilt a 2022 transit ticketing concept into a token-based system: offline QR passes, buy-now-start-later boarding and a privacy-safe operations console for transit staff, checked against WCAG 2.2 and European transit data standards.",
    href: "/work/smart-ticket",
    imageAlt:
      "The Smart Ticket operations console with fare revenue and an hourly boarding chart, beside a phone showing an active offline ticket with a QR code.",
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
