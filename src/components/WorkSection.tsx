"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { STRINGS } from "@/i18n/strings";

export function WorkSection() {
  const { lang } = useLanguage();
  const t = STRINGS[lang];

  return (
    <section
      id="enterprise-cases"
      aria-labelledby="enterprise-cases-title"
      className="scroll-mt-xl"
    >
      <div className="px-lg md:px-2xl lg:px-4xl">
        <div className="mx-auto w-full max-w-content">
          <div className="flex flex-col gap-lg">
            <div className="flex flex-col gap-xs">
              <div className="group flex items-center gap-xs">
                <h2
                  id="enterprise-cases-title"
                  tabIndex={-1}
                  className="min-w-0 scroll-mt-lg font-display text-headline-lg text-balance text-text-primary focus:outline-none lg:text-display-sm"
                >
                  {t.work.title}
                </h2>
              </div>
              <p className="text-body-lg text-text-secondary">
                {t.work.subtitle}
              </p>
            </div>

            <aside
              aria-label={t.work.ndaStrong}
              className="rounded-md border border-status-warning-border bg-status-warning-surface p-lg text-body-lg text-status-warning-text"
            >
              <p>
                {t.work.ndaBefore}{" "}
                <strong className="font-semibold">{t.work.ndaStrong}</strong>
                {t.work.ndaAfter}
              </p>
            </aside>

            <ul className="flex flex-col gap-md">
              {CASE_STUDIES.map((study) => {
                const cs =
                  t.caseStudies[study.id as keyof typeof t.caseStudies] ??
                  study;
                return (
                <li key={study.id}>
                  <article
                    data-card=""
                    aria-labelledby={`case-${study.id}`}
                    className="reveal-on-scroll grid gap-lg rounded-md border border-border-subtle bg-bg-surface-raised p-md shadow-kb-sm md:grid-cols-case-md md:items-center md:p-lg lg:grid-cols-case-lg"
                  >
                    {/* Controlled 16:10 image slot — ready for user's own artwork */}
                    <div className="group/thumb relative w-full min-w-0">
                      <div className="relative aspect-case w-full max-w-full overflow-hidden rounded-md border border-border-subtle bg-bg-surface-subtle">
                        <div
                          role="img"
                          aria-label={cs.imageAlt}
                          className="absolute -inset-px flex h-[calc(100%+2px)] w-[calc(100%+2px)] items-center justify-center bg-bg-surface-default transition-transform duration-slow ease-standard motion-safe:group-hover/thumb:scale-[1.02]"
                        />
                      </div>
                      <Link
                        href={study.href}
                        tabIndex={-1}
                        aria-hidden="true"
                        data-case-thumbnail-link=""
                        className="absolute inset-0 rounded-md"
                      />
                    </div>

                    <div className="flex w-full min-w-0 flex-col items-start gap-xs">
                      <p className="text-label-md text-text-secondary uppercase">
                        <span>{cs.domain}</span>{" "}
                        <span className="bullet-before">{cs.scope}</span>
                      </p>
                      <h3
                        id={`case-${study.id}`}
                        className="w-full text-title-md font-semibold text-pretty text-text-primary"
                      >
                        {cs.title}
                      </h3>
                      <p className="text-body-md text-text-secondary">
                        {cs.description}
                      </p>
                      <Link
                        href={study.href}
                        className="group/button inline-flex cursor-pointer items-center justify-center gap-xs rounded-md border border-transparent py-xs text-center text-label-lg font-semibold text-text-primary decoration-1 underline-offset-4 transition-[background-color,border-color,color,box-shadow] duration-fast ease-standard hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                      >
                        <span>{t.work.viewCase}</span>
                        <ArrowRight
                          size={16}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="shrink-0 transition-transform duration-fast ease-standard motion-safe:group-hover/button:translate-x-2xs"
                        />
                      </Link>
                    </div>
                  </article>
                </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
