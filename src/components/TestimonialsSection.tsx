"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Linkedin,
  Quote,
} from "lucide-react";
import { SITE_META, TESTIMONIALS } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { STRINGS } from "@/i18n/strings";

export function TestimonialsSection() {
  const { lang } = useLanguage();
  const t = STRINGS[lang].testimonials;
  const listRef = useRef<HTMLUListElement>(null);
  const [dragState, setDragState] = useState<"idle" | "active" | "settling">(
    "idle"
  );
  const [edgeState, setEdgeState] = useState<"start" | "middle" | "end">(
    "start"
  );
  const [visibleRange, setVisibleRange] = useState<string>("");
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const dragOrigin = useRef<{ x: number; scrollLeft: number } | null>(null);

  const syncCarouselState = useCallback(() => {
    const el = listRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft < maxScroll - 4);

    if (scrollLeft <= 4) {
      setEdgeState("start");
    } else if (scrollLeft >= maxScroll - 4) {
      setEdgeState("end");
    } else {
      setEdgeState("middle");
    }

    const items = Array.from(el.children) as HTMLElement[];
    if (items.length === 0) return;

    const isDesktop = window.innerWidth >= 768;
    const stepSize = isDesktop ? 2 : 1;

    // Find first item mostly in view
    let firstIdx = 0;
    for (let i = 0; i < items.length; i++) {
      const itemLeft = items[i].offsetLeft;
      if (itemLeft >= scrollLeft - items[i].offsetWidth * 0.4) {
        firstIdx = i;
        break;
      }
    }

    const startNum = firstIdx + 1;
    const endNum = Math.min(items.length, firstIdx + stepSize);
    setVisibleRange(
      isDesktop && startNum !== endNum
        ? t.rangeMulti(startNum, endNum, items.length)
        : t.rangeSingle(startNum, items.length)
    );
  }, [t]);

  useEffect(() => {
    syncCarouselState();
    window.addEventListener("resize", syncCarouselState);
    return () => window.removeEventListener("resize", syncCarouselState);
  }, [syncCarouselState]);

  const scrollByPage = (direction: -1 | 1) => {
    const el = listRef.current;
    if (!el) return;
    const firstItem = el.children[0] as HTMLElement | undefined;
    const itemWidth = firstItem ? firstItem.offsetWidth + 16 : 536;
    const isDesktop = window.innerWidth >= 768;
    const delta = itemWidth * (isDesktop ? 2 : 1) * direction;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.button !== 0) return;
    // Do not hijack link clicks
    if ((e.target as HTMLElement).closest("a, button")) return;
    const el = listRef.current;
    if (!el) return;
    dragOrigin.current = { x: e.clientX, scrollLeft: el.scrollLeft };
    setDragState("active");
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    if (dragState !== "active" || !dragOrigin.current || !listRef.current)
      return;
    const dx = e.clientX - dragOrigin.current.x;
    listRef.current.scrollLeft = dragOrigin.current.scrollLeft - dx;
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLUListElement>) => {
    if (dragState !== "active") return;
    dragOrigin.current = null;
    setDragState("settling");
    if (listRef.current?.hasPointerCapture(e.pointerId)) {
      listRef.current.releasePointerCapture(e.pointerId);
    }
    window.setTimeout(() => setDragState("idle"), 150);
  };

  const edgeClass =
    edgeState === "end"
      ? "at-end"
      : edgeState === "middle"
        ? "at-middle"
        : "";

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="scroll-mt-xl"
    >
      <div className="px-lg md:px-2xl lg:px-4xl">
        <div className="mx-auto w-full max-w-content">
          <div className="flex flex-col gap-lg">
            <div className="flex flex-col gap-xs">
              <div className="flex flex-wrap items-center gap-x-md gap-y-sm">
                <div className="group flex items-center gap-xs">
                  <h2
                    id="testimonials-title"
                    tabIndex={-1}
                    className="min-w-0 scroll-mt-lg font-display text-headline-lg text-balance text-text-primary focus:outline-none lg:text-display-sm"
                  >
                    {t.title}
                  </h2>
                </div>

                <div className="ml-auto">
                  <div className="flex items-center gap-xs print:hidden">
                    <p className="text-body-sm whitespace-nowrap text-text-secondary tabular-nums">
                      <span aria-hidden="true">{visibleRange}</span>
                    </p>
                    <button
                      type="button"
                      aria-label={t.prev}
                      title={t.prev}
                      aria-disabled={!canPrev}
                      onClick={() => canPrev && scrollByPage(-1)}
                      className="relative inline-flex size-xl shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-subtle bg-bg-surface-raised text-text-primary shadow-kb-sm transition-[color,background-color,border-color,scale] duration-fast ease-standard hover:border-border-interactive-hover hover:bg-bg-surface-default motion-safe:not-aria-disabled:active:scale-95 aria-disabled:cursor-not-allowed aria-disabled:border-border-interactive-disabled aria-disabled:bg-bg-surface-raised aria-disabled:text-text-interactive-disabled aria-disabled:shadow-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                    >
                      <ChevronLeft size={20} strokeWidth={2} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={t.next}
                      title={t.next}
                      aria-disabled={!canNext}
                      onClick={() => canNext && scrollByPage(1)}
                      className="relative inline-flex size-xl shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-subtle bg-bg-surface-raised text-text-primary shadow-kb-sm transition-[color,background-color,border-color,scale] duration-fast ease-standard hover:border-border-interactive-hover hover:bg-bg-surface-default motion-safe:not-aria-disabled:active:scale-95 aria-disabled:cursor-not-allowed aria-disabled:border-border-interactive-disabled aria-disabled:bg-bg-surface-raised aria-disabled:text-text-interactive-disabled aria-disabled:shadow-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                    >
                      <ChevronRight size={20} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <ul
              ref={listRef}
              onScroll={syncCarouselState}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              data-drag={dragState}
              style={{ "--kb-carousel-rows": 4 } as React.CSSProperties}
              className={`reveal-on-scroll fade-scroll-edges scrollbar-none relative -m-2xs grid snap-x snap-mandatory scroll-p-2xs auto-cols-[83%] grid-flow-col grid-rows-[repeat(var(--kb-carousel-rows),auto)] gap-md overflow-x-auto overscroll-x-contain p-2xs md:auto-cols-[calc((100%-2*var(--spacing-md)-var(--spacing-2xl))/2)] data-[drag=idle]:cursor-grab data-[drag=settling]:cursor-grab data-[drag=active]:cursor-grabbing data-[drag=active]:snap-none data-[drag=active]:select-none data-[drag=settling]:snap-none print:grid-flow-row print:grid-cols-2 print:overflow-visible ${edgeClass}`}
            >
              {TESTIMONIALS.map((item) => {
                const person =
                  t.people[item.id as keyof typeof t.people] ?? item;
                return (
                <li
                  key={item.id}
                  className="row-span-full grid snap-start grid-rows-subgrid"
                >
                  <figure
                    data-card=""
                    className="row-span-full grid w-full grid-rows-subgrid gap-md rounded-md border border-border-subtle bg-bg-surface-raised p-lg shadow-kb-sm"
                  >
                    <Quote
                      size={24}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="row-start-1 text-bg-accent-brand"
                    />
                    <blockquote
                      cite={SITE_META.recommendationsUrl}
                      className="row-start-2 text-body-md text-text-secondary"
                    >
                      <p>{person.quote ?? item.quote}</p>
                    </blockquote>

                    {(person.translatedFrom || person.contextNote) && (
                      <p className="row-start-3 text-body-sm text-text-muted">
                        {person.translatedFrom && (
                          <span>
                            {person.translatedFrom}
                            {person.contextNote ? " • " : ""}
                          </span>
                        )}
                        {person.contextNote}
                      </p>
                    )}

                    <figcaption className="row-start-4 flex items-center gap-sm border-t border-border-subtle pt-md">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-2xl shrink-0 items-center justify-center rounded-full bg-bg-avatar-base bg-avatar-glow text-title-sm text-text-primary"
                      >
                        {item.initials}
                      </span>
                      <span className="flex min-w-0 flex-col items-start gap-3xs">
                        <span className="text-title-sm">
                          <a
                            href={item.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${item.name}, LinkedIn profile (opens in a new tab)`}
                            className="inline-flex min-h-lg items-center gap-2xs rounded-sm text-text-link-default underline underline-offset-2 hover:text-text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                          >
                            {item.name}
                            <ExternalLink
                              size={14}
                              strokeWidth={2}
                              aria-hidden="true"
                              className="shrink-0"
                            />
                          </a>
                        </span>
                        <span className="min-h-lg content-center text-body-sm text-text-secondary">
                          {person.role}
                          <span aria-hidden="true"> | </span>
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${item.company}, company page on LinkedIn (opens in a new tab)`}
                            className="inline-flex min-h-lg items-center gap-2xs rounded-sm text-text-link-default underline underline-offset-2 hover:text-text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                          >
                            {item.company}
                            <ExternalLink
                              size={14}
                              strokeWidth={2}
                              aria-hidden="true"
                              className="shrink-0"
                            />
                          </a>
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
                );
              })}
            </ul>

            <div className="flex justify-end">
              <a
                href={SITE_META.recommendationsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/button inline-flex cursor-pointer items-center justify-center gap-xs rounded-md border border-border-interactive-default bg-bg-interactive-secondary-default px-md py-xs text-center text-label-lg text-text-interactive-secondary transition-[background-color,border-color,color,box-shadow] duration-fast ease-standard hover:border-border-interactive-hover hover:bg-bg-interactive-secondary-hover hover:text-text-on-accent active:bg-bg-interactive-secondary-active active:text-text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
              >
                <Linkedin size={16} strokeWidth={2} aria-hidden="true" className="shrink-0" />
                <span>{t.readFull}</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-fast motion-safe:group-hover/button:translate-x-3xs motion-safe:group-hover/button:-translate-y-3xs"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
