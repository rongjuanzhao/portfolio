import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  FileText,
  House,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { FaqSection } from "@/components/about/FaqSection";

export const metadata: Metadata = {
  title: "About - Karolina Kita",
  description:
    "Background, principles and career of Karolina Kita, a Senior Product Designer with a psychology degree who works on enterprise workflows and design systems.",
};

const BTN_BASE =
  "group/button inline-flex cursor-pointer items-center justify-center gap-xs rounded-md px-md py-xs text-center text-label-lg wrap-anywhere transition-[background-color,border-color,color,box-shadow] duration-fast ease-standard disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus";
const BTN_SECONDARY = `${BTN_BASE} border border-border-interactive-default bg-bg-interactive-secondary-default text-text-interactive-secondary hover:border-border-interactive-hover hover:bg-bg-interactive-secondary-hover hover:text-text-on-accent active:bg-bg-interactive-secondary-active active:text-text-on-accent disabled:border-border-interactive-disabled disabled:text-text-interactive-disabled`;
const BTN_PRIMARY = `${BTN_BASE} bg-bg-interactive-primary-default font-semibold text-text-interactive-primary shadow-sm hover:bg-bg-interactive-primary-hover active:bg-bg-interactive-primary-active disabled:bg-bg-interactive-disabled disabled:text-text-interactive-disabled disabled:shadow-none`;

const CARD =
  "rounded-md border border-border-subtle bg-bg-surface-raised shadow-sm flex flex-col p-lg gap-sm reveal-on-scroll";

const PRINCIPLES = [
  {
    title: "Clarity First",
    body: "Complex tools don’t have to feel messy. I organise information so users can quickly find what they need without feeling lost in buttons and tables.",
  },
  {
    title: "Thinking Beyond the Happy Path",
    body: "Real life is full of edge cases. I always design for empty states, slow loading times, long lists, and error screens so the app stays helpful when things go wrong.",
  },
  {
    title: "Using Psychology in Practice",
    body: "My psychology background helps me understand how people focus and make choices. I use this to keep screens simple and prevent users from feeling tired or overwhelmed.",
  },
  {
    title: "Talking to Developers Early",
    body: "Great design means nothing if it cannot be built easily. I share early ideas and sketches with engineers to make sure our solutions make sense in code.",
  },
];

const CAREER = [
  {
    period: "2023 - Present",
    title: "Design Systems & Product Design",
    summary:
      "Programado - Senior Product Designer (Consulting / Contract), from 2023 to 2026 alongside my full-time role at GlobalLogic Poland",
    focus:
      "Leading the design and evolution of scalable design systems tailored to enterprise frontend frameworks (such as PrimeNG and Angular). Defining design tokens, theming structures (Light and Dark mode), and accessibility standards to help product teams deliver consistent interfaces faster.",
    skills: [
      "Design Systems",
      "Design Tokens",
      "Component Guidelines",
      "Accessible UI (WCAG 2.1 AA)",
      "PrimeNG Alignment",
    ],
  },
  {
    period: "2019 - 2026",
    title: "Enterprise Platforms & B2B Solutions",
    summary:
      "GlobalLogic Poland - UX/UI Designer (2019 - 2023), then Senior UX/UI Designer (2024 - 2026)",
    focus:
      "Designed core workflows for large-scale European automotive platforms, fleet telematics and data governance portals. Designed complex data tables, multi-variable filtering and role-based access models (RBAC). Documented edge cases, interaction states and system behaviour so engineering and product teams could build without guessing.",
    skills: [
      "Enterprise UX",
      "Data Tables & Filters",
      "Permissions (RBAC)",
      "Developer Handoff",
      "WCAG 2.1 AA",
    ],
  },
  {
    period: "2018 - 2019",
    title: "FinTech Research & Interaction Foundations",
    summary: "Cinkciarz.pl - Junior UX Researcher & Designer",
    focus:
      "Conducted usability testing, user interviews, and competitor benchmarking. Designed multi-step currency exchange workflows, transaction calculators, and supported the creation of early internal UI component libraries.",
    skills: [
      "Usability Testing",
      "User Interviews",
      "Competitor Analysis",
      "Interaction Design",
      "Design Systems",
    ],
  },
  {
    period: "2015 - 2020",
    title: "Academic Foundation in Psychology",
    summary: "University of Zielona Góra - MSc in Psychology",
    focus:
      "Built a strong foundation in human behaviour, decision-making, and research methodology. Conducted quantitative and qualitative studies, learning how to analyse user needs objectively and design interfaces that reduce cognitive strain.",
    skills: [
      "Cognitive Psychology",
      "Quantitative Research",
      "Qualitative Research",
      "Behavioural Analysis",
      "Research Methodology",
    ],
  },
];

function CopyLinkIcon({ section, label }: { section: string; label: string }) {
  return (
    <a
      href={`#${section}`}
      aria-label={`Copy link to section: ${label}`}
      title="Copy link to section"
      className="inline-flex size-lg shrink-0 items-center justify-center rounded-sm text-text-secondary hover:text-text-primary print:hidden opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1.125rem"
        height="1.125rem"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    </a>
  );
}

function SectionHeading({
  id,
  title,
  intro,
}: {
  id: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="flex flex-col gap-xs">
      <div className="group flex items-center gap-xs">
        <h2
          id={`${id}-title`}
          tabIndex={-1}
          className="min-w-0 scroll-mt-lg font-display text-headline-lg text-balance text-text-primary focus:outline-none lg:text-display-sm"
        >
          {title}
        </h2>
        <CopyLinkIcon section={id} label={title} />
        <span role="status" className="sr-only" />
      </div>
      <p className="text-body-lg text-text-secondary">{intro}</p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-canvas font-sans text-text-primary antialiased selection:bg-bg-accent-brand-subtle selection:text-text-primary">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-md focus:left-md focus:z-skip focus:rounded-md focus:bg-bg-surface-raised focus:px-md focus:py-xs focus:text-label-lg focus:shadow-md print:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
      >
        Skip to main content
      </a>
      <SiteHeader activeKey="about" />
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 pb-3xl focus:outline-none lg:pb-4xl print:pb-0"
      >
        <div>
          {/* Intro */}
          <section aria-labelledby="about-title" className="pt-xl">
            <div className="px-lg md:px-2xl lg:px-4xl">
              <div className="mx-auto w-full max-w-content">
                <nav aria-label="Breadcrumb">
                  <ol className="flex flex-wrap items-center gap-xs text-body-sm text-text-secondary">
                    <li className="flex items-center gap-xs">
                      <Link
                        href="/"
                        className="inline-flex items-center gap-2xs rounded-sm underline underline-offset-2 hover:text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                      >
                        <House
                          size={16}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        Home
                      </Link>
                    </li>
                    <li className="flex items-center gap-xs">
                      <ChevronRight
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                      <span aria-current="page" className="text-text-primary">
                        About
                      </span>
                    </li>
                  </ol>
                </nav>
                <div className="mt-xl flex flex-col gap-lg">
                  <h1
                    id="about-title"
                    className="font-display text-display-sm font-normal text-balance text-text-primary md:text-display-md"
                  >
                    Designing Clarity for Complex Software
                  </h1>
                  <p className="text-body-md text-text-secondary">
                    I am a Senior Product Designer with a background in
                    psychology. Since 2018, I have been turning complicated
                    software into clear, practical tools that people actually
                    enjoy using. My psychology foundation helps me understand
                    how people think, make decisions, and deal with cognitive
                    overload in fast-paced work environments.
                  </p>
                  <p className="text-body-md text-text-secondary">
                    I specialise in data-heavy enterprise workflows, B2B SaaS
                    platforms, and multi-brand design systems. Working closely
                    with product managers and engineers, I connect how people
                    behave with a consistent design and what the team can
                    build.
                  </p>
                  <div className="flex flex-wrap justify-end gap-sm">
                    <Link href="/cv" className={BTN_SECONDARY}>
                      <FileText
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                      <span>View CV</span>
                    </Link>{" "}
                    <Link href="/#enterprise-cases" className={BTN_PRIMARY}>
                      <span>Explore Case Studies</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Philosophy */}
          <section
            id="philosophy"
            aria-labelledby="philosophy-title"
            data-anchor=""
            className="pt-3xl"
          >
            <div className="px-lg md:px-2xl lg:px-4xl">
              <div className="mx-auto w-full max-w-content">
                <div className="flex flex-col gap-xl">
                  <SectionHeading
                    id="philosophy"
                    title="How I Like to Work"
                    intro="Good software should make work easier, not harder. Here are a few simple principles I follow on every project:"
                  />
                  <div className="grid gap-xl md:grid-cols-2 md:items-stretch lg:grid-cols-about-lg">
                    <ul className="flex min-w-0 flex-col gap-md">
                      {PRINCIPLES.map((p) => (
                        <li key={p.title} data-card="" className={CARD}>
                          <h3 className="text-title-md text-balance text-text-primary">
                            {p.title}
                          </h3>
                          <p className="text-body-md text-text-secondary">
                            {p.body}
                          </p>
                        </li>
                      ))}
                    </ul>
                    <figure className="flex h-full min-w-0 flex-col gap-sm">
                      <div className="relative aspect-portrait w-full max-w-full overflow-hidden rounded-md border border-border-subtle bg-bg-avatar-base bg-portrait-glow shadow-sm md:aspect-auto md:min-h-0 md:flex-1">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/assets/site/portrait.webp"
                          width={376}
                          height={566}
                          alt="Karolina Kita"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-slow ease-standard opacity-100"
                        />
                      </div>
                      <figcaption className="text-center text-body-sm text-text-primary">
                        <span className="block">Based in Poland</span>
                        <span className="block">Senior Product Designer</span>
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Career */}
          <section
            id="career"
            aria-labelledby="career-title"
            data-anchor=""
            className="pt-3xl"
          >
            <div className="px-lg md:px-2xl lg:px-4xl">
              <div className="mx-auto w-full max-w-content">
                <div className="flex flex-col gap-lg">
                  <SectionHeading
                    id="career"
                    title="Career Progression"
                    intro="2015 - Present"
                  />
                  <ol className="flex flex-col gap-md">
                    {CAREER.map((job) => (
                      <li key={job.title}>
                        <article data-card="" className={CARD}>
                          <p className="text-body-sm text-text-secondary">
                            {job.period}
                          </p>
                          <div className="flex flex-col gap-2xs">
                            <h3 className="text-title-lg text-balance text-text-primary">
                              {job.title}
                            </h3>
                            <p className="text-body-md text-text-secondary">
                              {job.summary}
                            </p>
                          </div>
                          <dl className="grid grid-cols-term gap-x-xs text-body-md">
                            <dt className="font-medium text-text-primary">
                              Focus:
                            </dt>
                            <dd className="min-w-0 text-text-secondary">
                              {job.focus}
                            </dd>
                          </dl>
                          <ul
                            aria-label="Skills"
                            className="flex flex-wrap gap-xs"
                          >
                            {job.skills.map((skill) => (
                              <li
                                key={skill}
                                className="rounded-full border px-sm py-3xs text-label-sm border-transparent bg-bg-badge-default text-text-primary"
                              >
                                {skill}
                              </li>
                            ))}
                          </ul>
                        </article>
                      </li>
                    ))}
                  </ol>
                  <div className="flex flex-wrap justify-end gap-sm pt-xs">
                    <Link href="/#enterprise-cases" className={BTN_PRIMARY}>
                      <span>Explore Case Studies</span>
                      <ArrowRight
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="shrink-0 transition-transform duration-fast ease-standard motion-safe:group-hover/button:translate-x-2xs"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <FaqSection />
        </div>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
