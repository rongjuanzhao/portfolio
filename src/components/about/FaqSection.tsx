"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { STRINGS } from "@/i18n/strings";
import type { FaqAnswer } from "@/i18n/strings";

function FaqAnswerBody({
  answer,
  colon,
}: {
  answer: FaqAnswer;
  colon: string;
}) {
  if (answer.kind === "paragraph") {
    return (
      <p className="text-body-md text-text-secondary">{answer.text}</p>
    );
  }
  return (
    <>
      <p className="text-body-md text-text-secondary">{answer.intro}</p>
      <ul className="flex list-disc flex-col gap-xs pl-lg text-body-md text-text-secondary marker:text-text-secondary">
        {answer.items.map((group) => (
          <li key={group.label}>
            <strong className="font-semibold text-text-primary">
              {group.label}
              {colon}
            </strong>{" "}
            {group.text}
          </li>
        ))}
      </ul>
    </>
  );
}

export function FaqSection() {
  const { lang } = useLanguage();
  const t = STRINGS[lang].about.faq;
  const colon = lang === "zh" ? "：" : ":";
  const [open, setOpen] = useState<Set<number>>(() => new Set());

  const toggle = (index: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section id="faq" aria-labelledby="faq-title" data-anchor="" className="pt-3xl">
      <div className="px-lg md:px-2xl lg:px-4xl">
        <div className="mx-auto w-full max-w-content">
          <div className="flex flex-col gap-lg">
            <div className="flex flex-col gap-xs">
              <div className="group flex items-center gap-xs">
                <h2
                  id="faq-title"
                  tabIndex={-1}
                  className="min-w-0 scroll-mt-lg font-display text-headline-lg text-balance text-text-primary focus:outline-none lg:text-display-sm"
                >
                  {t.title}
                </h2>
                <a
                  href="#faq"
                  aria-label={`Copy link to section: ${t.title}`}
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
                <span role="status" className="sr-only" />
              </div>
              <p className="text-body-lg text-text-secondary">
                {t.intro}
              </p>
            </div>
            <ul className="flex flex-col gap-sm">
              {t.items.map((item, index) => {
                const isOpen = open.has(index);
                const buttonId = `faq-q-${index}`;
                const regionId = `faq-a-${index}`;
                return (
                  <li
                    key={item.question}
                    className="rounded-md border border-border-subtle bg-bg-surface-default"
                  >
                    <h3 className="text-title-md text-text-primary">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={regionId}
                        onClick={() => toggle(index)}
                        className="flex w-full items-center justify-between gap-md rounded-md px-lg py-md text-left transition-[color] duration-fast hover:text-text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                      >
                        <span className="min-w-0">{item.question}</span>
                        <ChevronDown
                          size={20}
                          strokeWidth={2}
                          aria-hidden="true"
                          className={`shrink-0 text-text-secondary transition-transform duration-medium ease-standard ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    <div
                      id={regionId}
                      role="region"
                      aria-labelledby={buttonId}
                      inert={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-medium ease-standard ${
                        isOpen ? "grid-rows-expanded" : "grid-rows-collapsed"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="flex flex-col gap-sm px-lg pb-lg">
                          <FaqAnswerBody
                            answer={item.answer}
                            colon={colon}
                          />
                        </div>
                      </div>
                    </div>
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
