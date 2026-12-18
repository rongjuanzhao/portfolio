"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, FileText } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { STRINGS } from "@/i18n/strings";

export function HeroSection() {
  const { lang } = useLanguage();
  const t = STRINGS[lang].hero;

  return (
    <section aria-labelledby="hero-title" className="pt-2xl md:pt-3xl">
      <div className="px-lg md:px-2xl lg:px-4xl">
        <div className="mx-auto w-full max-w-content">
          <div className="flex flex-col gap-lg">
            <p className="text-label-md text-text-secondary uppercase">
              <span>Karolina Kita</span>{" "}
              <span className="bullet-before">{t.role}</span>
            </p>
            <h1
              id="hero-title"
              className="font-display text-display-sm font-normal text-balance text-text-primary md:text-display-md"
            >
              {t.title}
            </h1>
            <p className="font-display text-headline-sm text-text-secondary">
              {t.intro}
            </p>
            <div className="flex flex-col items-start gap-sm sm:flex-row sm:flex-wrap sm:items-stretch">
              <a
                href="#enterprise-cases"
                className="group/button inline-flex cursor-pointer items-center justify-center gap-xs rounded-md bg-bg-interactive-primary-default px-md py-xs text-center text-label-lg font-semibold text-text-interactive-primary shadow-kb-sm transition-[background-color,border-color,color,box-shadow] duration-fast ease-standard hover:bg-bg-interactive-primary-hover active:bg-bg-interactive-primary-active focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
              >
                <span>{t.explore}</span>
                <ArrowDown
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-fast ease-standard motion-safe:group-hover/button:translate-y-2xs"
                />
              </a>
              <Link
                href="/cv"
                className="group/button inline-flex cursor-pointer items-center justify-center gap-xs rounded-md border border-border-interactive-default bg-bg-interactive-secondary-default px-md py-xs text-center text-label-lg text-text-interactive-secondary transition-[background-color,border-color,color,box-shadow] duration-fast ease-standard hover:border-border-interactive-hover hover:bg-bg-interactive-secondary-hover hover:text-text-on-accent active:bg-bg-interactive-secondary-active active:text-text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
              >
                <FileText size={16} strokeWidth={2} aria-hidden="true" className="shrink-0" />
                <span>{t.viewCv}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
