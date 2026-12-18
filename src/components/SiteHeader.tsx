"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "@/i18n/LanguageProvider";
import { STRINGS } from "@/i18n/strings";

const NAV_ITEMS = [
  { href: "/", key: "work" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function SiteHeader({ activeKey = "work" }: { activeKey?: string }) {
  const { theme, setTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const t = STRINGS[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`kb-site-header sticky top-0 z-header border-b border-border-subtle px-lg pt-sm pb-xs md:px-2xl md:py-sm lg:px-4xl short:static transition-[box-shadow,background-color,border-color] duration-medium ease-standard ${
        scrolled
          ? "bg-bg-canvas-translucent backdrop-blur-md shadow-kb-sm"
          : "bg-bg-canvas shadow-none"
      }`}
    >
      <div className="mx-auto grid w-full max-w-header grid-cols-[1fr_auto] items-center gap-x-md gap-y-xs md:grid-cols-header">
        <Link
          href="/"
          aria-label="K.Kita - Karolina Kita, home page"
          className="inline-flex h-7 w-[102px] items-center justify-self-start rounded-sm text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
        >
          <span className="inline-flex items-baseline font-sans text-[1.25rem] font-normal tracking-[0.14em] leading-none select-none">
            <span>K</span>
            <span
              className="mx-[1px] inline-block size-[4px] rounded-full bg-bg-accent-brand"
              aria-hidden="true"
            />
            <span>KITA</span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="order-last w-full md:order-none md:w-auto"
        >
          <ul className="isolate flex flex-wrap items-center justify-center gap-2xs">
            {NAV_ITEMS.map((item) => {
              const isActive = item.key === activeKey;
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative block rounded-md px-sm py-xs text-label-lg transition-[color,background-color] duration-medium ease-standard focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus ${
                      isActive
                        ? "text-text-on-accent"
                        : "text-text-primary hover:bg-bg-surface-default"
                    }`}
                  >
                    {isActive && (
                      <span
                        data-pill={item.key}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10 rounded-md border border-transparent bg-bg-accent-brand text-text-on-accent opacity-100"
                      >
                        <span
                          data-pill-underline=""
                          className="absolute inset-x-sm bottom-xs -mx-px translate-y-full border-b-2 border-current"
                        />
                      </span>
                    )}
                    {t.nav[item.key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="justify-self-end">
          <div className="isolate flex items-center gap-xs">
            <div
              role="group"
              aria-label={t.langToggle.label}
              className="kb-lang-toggle isolate inline-flex items-center rounded-md border border-border-subtle bg-bg-surface-raised p-2xs shadow-kb-sm"
            >
              <button
                type="button"
                data-lang-option="zh"
                aria-pressed={lang === "zh"}
                aria-label={t.langToggle.ariaZh}
                title={t.langToggle.ariaZh}
                onClick={() => setLang("zh")}
                className="relative inline-flex cursor-pointer items-center justify-center rounded-sm px-sm py-xs text-label-md text-text-secondary transition-[color,background-color] duration-medium ease-standard not-aria-pressed:hover:bg-bg-surface-default not-aria-pressed:hover:text-text-primary aria-pressed:text-text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
              >
                <span
                  data-lang-pill="zh"
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -z-10 rounded-sm border border-transparent bg-bg-accent-brand shadow-kb-sm transition-opacity duration-fast ${
                    lang === "zh" ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span
                    data-lang-pill-underline=""
                    className="absolute inset-x-2xs bottom-2xs translate-y-full border-b-2 border-current"
                  />
                </span>
                {t.langToggle.optionZh}
              </button>
              <button
                type="button"
                data-lang-option="en"
                aria-pressed={lang === "en"}
                aria-label={t.langToggle.ariaEn}
                title={t.langToggle.ariaEn}
                onClick={() => setLang("en")}
                className="relative inline-flex cursor-pointer items-center justify-center rounded-sm px-sm py-xs text-label-md text-text-secondary transition-[color,background-color] duration-medium ease-standard not-aria-pressed:hover:bg-bg-surface-default not-aria-pressed:hover:text-text-primary aria-pressed:text-text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
              >
                <span
                  data-lang-pill="en"
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -z-10 rounded-sm border border-transparent bg-bg-accent-brand shadow-kb-sm transition-opacity duration-fast ${
                    lang === "en" ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span
                    data-lang-pill-underline=""
                    className="absolute inset-x-2xs bottom-2xs translate-y-full border-b-2 border-current"
                  />
                </span>
                {t.langToggle.optionEn}
              </button>
            </div>

            <div
            role="group"
            aria-label="Colour theme"
            className="kb-theme-toggle isolate inline-flex items-center rounded-md border border-border-subtle bg-bg-surface-raised p-2xs shadow-kb-sm"
          >
            <button
              type="button"
              data-theme-option="light"
              aria-pressed={theme === "light"}
              aria-label="Light mode"
              title="Light mode"
              onClick={() => setTheme("light")}
              className="group/theme relative inline-flex cursor-pointer items-center justify-center rounded-sm px-md py-xs text-text-secondary transition-[color,background-color] duration-medium ease-standard not-aria-pressed:hover:bg-bg-surface-default not-aria-pressed:hover:text-text-primary aria-pressed:text-text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
            >
              <span
                data-pill="light"
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 -z-10 rounded-sm border border-transparent bg-bg-accent-brand shadow-kb-sm transition-opacity duration-fast ${
                  theme === "light" ? "opacity-100" : "opacity-0"
                }`}
              />
              <Sun
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className={theme === "light" ? "fill-current" : ""}
              />
            </button>
            <button
              type="button"
              data-theme-option="dark"
              aria-pressed={theme === "dark"}
              aria-label="Dark mode"
              title="Dark mode"
              onClick={() => setTheme("dark")}
              className="group/theme relative inline-flex cursor-pointer items-center justify-center rounded-sm px-md py-xs text-text-secondary transition-[color,background-color] duration-medium ease-standard not-aria-pressed:hover:bg-bg-surface-default not-aria-pressed:hover:text-text-primary aria-pressed:text-text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
            >
              <span
                data-pill="dark"
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 -z-10 rounded-sm border border-transparent bg-bg-accent-brand shadow-kb-sm transition-opacity duration-fast ${
                  theme === "dark" ? "opacity-100" : "opacity-0"
                }`}
              />
              <Moon
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className={theme === "dark" ? "fill-current" : ""}
              />
            </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
