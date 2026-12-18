"use client";

import React from "react";
import { ArrowUpRight, BookOpen, Figma, Github } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { STRINGS } from "@/i18n/strings";

export function BehindDesignSection() {
  const { lang } = useLanguage();
  const t = STRINGS[lang].behindDesign;

  return (
    <section
      id="behind-the-design"
      aria-labelledby="behind-the-design-title"
      className="reveal-on-scroll"
    >
      <div className="px-lg md:px-2xl lg:px-4xl">
        <div className="mx-auto w-full max-w-content">
          <div className="rounded-md border border-status-info-border bg-status-info-surface p-lg text-status-info-text">
            <div className="flex flex-col gap-sm">
              <div className="group flex items-center gap-xs">
                <h3
                  id="behind-the-design-title"
                  tabIndex={-1}
                  className="min-w-0 scroll-mt-lg text-title-md font-semibold text-text-primary focus:outline-none"
                >
                  {t.title}
                </h3>
              </div>
              <div className="flex flex-col gap-md">
                <p className="text-body-md text-text-secondary">
                  {t.body}
                </p>
                <div className="flex flex-wrap gap-x-lg gap-y-sm">
                  <a
                    href={SITE_META.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-2xs rounded-sm border-y border-transparent py-xs text-label-lg font-semibold text-text-primary decoration-1 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                  >
                    <Figma size={16} strokeWidth={2} aria-hidden="true" className="shrink-0" />
                    <span>{t.figma}</span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-fast motion-safe:group-hover/link:translate-x-3xs motion-safe:group-hover/link:-translate-y-3xs"
                    />
                  </a>
                  <a
                    href={SITE_META.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-2xs rounded-sm border-y border-transparent py-xs text-label-lg font-semibold text-text-primary decoration-1 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                  >
                    <Github size={16} strokeWidth={2} aria-hidden="true" className="shrink-0" />
                    <span>{t.github}</span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-fast motion-safe:group-hover/link:translate-x-3xs motion-safe:group-hover/link:-translate-y-3xs"
                    />
                  </a>
                  <a
                    href={SITE_META.storybookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-2xs rounded-sm border-y border-transparent py-xs text-label-lg font-semibold text-text-primary decoration-1 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                  >
                    <BookOpen size={16} strokeWidth={2} aria-hidden="true" className="shrink-0" />
                    <span>{t.storybook}</span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-fast motion-safe:group-hover/link:translate-x-3xs motion-safe:group-hover/link:-translate-y-3xs"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
