"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: React.ReactNode;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      "Why Do You Focus on Case Studies Rather than Visual Platforms like Dribbble?",
    answer: (
      <p className="text-body-md text-text-secondary">
        Enterprise software cannot be fully explained in a single static
        visual. Most of my work involves confidential B2B tools, detailed
        tables, permissions, and complex workflows covered by NDAs. I prefer
        sharing in-depth case studies that explain the problem, real
        constraints, and the reasoning behind each design decision.
      </p>
    ),
  },
  {
    question:
      "How Does a Background in Psychology Shape Your Design Work?",
    answer: (
      <p className="text-body-md text-text-secondary">
        Psychology helps me understand how people process information, make
        choices, and handle heavy workloads. In complex business tools, good
        design reduces mental fatigue by organising information clearly and
        preventing mistakes before they happen.
      </p>
    ),
  },
  {
    question: "How Do You Collaborate with Cross-Functional Teams?",
    answer: (
      <>
        <p className="text-body-md text-text-secondary">
          Great software is always a team effort:
        </p>
        <ul className="flex list-disc flex-col gap-xs pl-lg text-body-md text-text-secondary marker:text-text-secondary">
          <li>
            <strong className="font-semibold text-text-primary">
              Product Managers:
            </strong>{" "}
            Partner early to understand business goals, prioritise
            requirements, and define realistic delivery phases.
          </li>
          <li>
            <strong className="font-semibold text-text-primary">
              Frontend Developers:
            </strong>{" "}
            Work closely on technical feasibility, component libraries, and
            clear handoff documentation so designs are straightforward to
            build.
          </li>
          <li>
            <strong className="font-semibold text-text-primary">
              QA Specialists:
            </strong>{" "}
            Provide clear states, edge cases, and accessibility guidelines
            (WCAG 2.1 AA) to make testing smooth and predictable.
          </li>
        </ul>
      </>
    ),
  },
  {
    question: "What Kinds of Problems Do You Enjoy Working On Most?",
    answer: (
      <p className="text-body-md text-text-secondary">
        I enjoy projects with heavy data and complex logic, like automotive
        platforms, management portals, and financial tools. Turning messy,
        complicated workflows into simple, predictable tools that save people
        time is what I find most rewarding.
      </p>
    ),
  },
];

export function FaqSection() {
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
                  How I Think &amp; Work
                </h2>
                <a
                  href="#faq"
                  aria-label="Copy link to section: How I Think & Work"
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
                A few common questions about my design approach, background,
                and how I collaborate with teams.
              </p>
            </div>
            <ul className="flex flex-col gap-sm">
              {FAQ_ITEMS.map((item, index) => {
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
                          {item.answer}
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
