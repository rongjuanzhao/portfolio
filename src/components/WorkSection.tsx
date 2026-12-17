import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolio";

export function WorkSection() {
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
                  Selected Work &amp; Case Studies
                </h2>
              </div>
              <p className="text-body-lg text-text-secondary">
                A closer look at how I tackle complex B2B workflows, structure
                dense data, and collaborate with product teams to solve real
                business problems.
              </p>
            </div>

            <aside
              aria-label="Confidentiality note"
              className="rounded-md border border-status-warning-border bg-status-warning-surface p-lg text-body-lg text-status-warning-text"
            >
              <p>
                Due to confidentiality and{" "}
                <strong className="font-semibold">NDAs</strong>, client names,
                product names and sensitive business data in the case studies
                have been anonymised. In-depth walkthroughs of proprietary flows
                are available during interviews.
              </p>
            </aside>

            <ul className="flex flex-col gap-md">
              {CASE_STUDIES.map((study) => (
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
                          aria-label={study.imageAlt}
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
                        <span>{study.domain}</span>{" "}
                        <span className="bullet-before">{study.scope}</span>
                      </p>
                      <h3
                        id={`case-${study.id}`}
                        className="w-full text-title-md font-semibold text-pretty text-text-primary"
                      >
                        {study.title}
                      </h3>
                      <p className="text-body-md text-text-secondary">
                        {study.description}
                      </p>
                      <Link
                        href={study.href}
                        className="group/button inline-flex cursor-pointer items-center justify-center gap-xs rounded-md border border-transparent py-xs text-center text-label-lg font-semibold text-text-primary decoration-1 underline-offset-4 transition-[background-color,border-color,color,box-shadow] duration-fast ease-standard hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                      >
                        <span>View Case Study</span>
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
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
