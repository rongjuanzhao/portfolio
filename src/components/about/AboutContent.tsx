"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, FileText, House } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { STRINGS } from "@/i18n/strings";

const BTN_BASE =
  "group/button inline-flex cursor-pointer items-center justify-center gap-xs rounded-md px-md py-xs text-center text-label-lg wrap-anywhere transition-[background-color,border-color,color,box-shadow] duration-fast ease-standard disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus";
const BTN_SECONDARY = `${BTN_BASE} border border-border-interactive-default bg-bg-interactive-secondary-default text-text-interactive-secondary hover:border-border-interactive-hover hover:bg-bg-interactive-secondary-hover hover:text-text-on-accent active:bg-bg-interactive-secondary-active active:text-text-on-accent disabled:border-border-interactive-disabled disabled:text-text-interactive-disabled`;
const BTN_PRIMARY = `${BTN_BASE} bg-bg-interactive-primary-default font-semibold text-text-interactive-primary shadow-sm hover:bg-bg-interactive-primary-hover active:bg-bg-interactive-primary-active disabled:bg-bg-interactive-disabled disabled:text-text-interactive-disabled disabled:shadow-none`;

const CARD =
  "rounded-md border border-border-subtle bg-bg-surface-raised shadow-sm flex flex-col p-lg gap-sm reveal-on-scroll";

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

export function AboutContent() {
  const { lang } = useLanguage();
  const t = STRINGS[lang].about;

  return (
    <>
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
                    {t.breadcrumb.home}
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
                    {t.breadcrumb.current}
                  </span>
                </li>
              </ol>
            </nav>
            <div className="mt-xl flex flex-col gap-lg">
              <h1
                id="about-title"
                className="font-display text-display-sm font-normal text-balance text-text-primary md:text-display-md"
              >
                {t.title}
              </h1>
              <p className="text-body-md text-text-secondary">{t.intro1}</p>
              <p className="text-body-md text-text-secondary">{t.intro2}</p>
              <div className="flex flex-wrap justify-end gap-sm">
                <Link href="/cv" className={BTN_SECONDARY}>
                  <FileText
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span>{t.viewCv}</span>
                </Link>{" "}
                <Link href="/#enterprise-cases" className={BTN_PRIMARY}>
                  <span>{t.exploreCases}</span>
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
                title={t.principles.title}
                intro={t.principles.intro}
              />
              <div className="grid gap-xl md:grid-cols-2 md:items-stretch lg:grid-cols-about-lg">
                <ul className="flex min-w-0 flex-col gap-md">
                  {t.principles.items.map((p) => (
                    <li key={p.title} data-card="" className={CARD}>
                      <h3 className="text-title-md text-balance text-text-primary">
                        {p.title}
                      </h3>
                      <p className="text-body-md text-text-secondary">{p.body}</p>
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
                      alt=""
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-slow ease-standard opacity-100"
                    />
                  </div>
                  <figcaption className="text-center text-body-sm text-text-primary">
                    <span className="block">{t.portrait.location}</span>
                    <span className="block">{t.portrait.role}</span>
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
                title={t.career.title}
                intro={t.career.intro}
              />
              <ol className="flex flex-col gap-md">
                {t.career.entries.map((job) => (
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
                          {lang === "zh" ? "工作重点：" : "Focus:"}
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
                  <span>{t.exploreCases}</span>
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
    </>
  );
}
