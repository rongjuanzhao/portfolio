"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Linkedin, Mail } from "lucide-react";
import { SITE_META } from "@/data/portfolio";

export function SiteFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <footer className="bg-bg-footer">
      <div className="px-lg pt-3xl pb-xl md:px-2xl lg:px-4xl">
        <div className="mx-auto w-full max-w-content">
          <div className="grid gap-2xl md:grid-cols-2 lg:mx-auto lg:max-w-footer">
            <nav aria-labelledby="footer-explore-title">
              <h2
                id="footer-explore-title"
                className="text-title-md text-text-primary"
              >
                Explore
              </h2>
              <ul className="mt-md flex flex-col items-start gap-xs">
                {[
                  { label: "Work", href: "/" },
                  { label: "About", href: "/about" },
                  { label: "Contact", href: "/contact" },
                  { label: "CV", href: "/cv" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="-mx-2xs block rounded-sm px-2xs py-3xs text-body-md text-text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <section aria-labelledby="footer-contact-title">
              <h2
                id="footer-contact-title"
                className="text-title-md text-text-primary"
              >
                Contact
              </h2>
              <ul className="mt-md flex flex-col gap-sm">
                <li className="flex items-center gap-sm">
                  <Linkedin
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 text-text-secondary"
                  />
                  <a
                    href={SITE_META.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm text-body-md text-text-link-default underline underline-offset-2 hover:text-text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                  >
                    Karolina Kita | LinkedIn
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-xs">
                  <span className="relative inline-flex min-w-0 flex-wrap items-center gap-xs">
                    <a
                      href={`mailto:${SITE_META.email}`}
                      className="inline-flex min-w-0 items-center gap-sm rounded-sm text-text-link-default underline underline-offset-2 hover:text-text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                    >
                      <Mail
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="shrink-0 text-text-secondary"
                      />
                      <span className="min-w-0 break-all text-body-md">
                        {SITE_META.email}
                      </span>
                    </a>
                    <span className="inline-flex shrink-0">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label={
                          copied ? "Email copied" : "Copy email address"
                        }
                        title={copied ? "Copied!" : "Copy email address"}
                        className="inline-flex size-xl cursor-pointer items-center justify-center rounded-sm text-text-link-default transition-[color,background-color] duration-fast hover:bg-bg-accent-brand-subtle hover:text-text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
                      >
                        {copied ? (
                          <Check size={16} strokeWidth={2} aria-hidden="true" />
                        ) : (
                          <Copy size={16} strokeWidth={2} aria-hidden="true" />
                        )}
                      </button>
                    </span>
                  </span>
                </li>
              </ul>
            </section>
          </div>

          <div className="mt-4xl flex flex-col gap-2xs text-center text-body-sm text-text-secondary">
            <p>
              © 2026 Karolina Kita | All Rights Reserved |{" "}
              <a
                href={SITE_META.changelogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm whitespace-nowrap text-text-link-default underline underline-offset-2 hover:text-text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
              >
                Version {SITE_META.version}
              </a>
            </p>
            <p>Designed in Figma, prototyped &amp; built with Claude AI assistance</p>
            <p>
              <Link
                href="/privacy"
                className="rounded-sm text-text-link-default underline underline-offset-2 hover:text-text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
              >
                Privacy
              </Link>{" "}
              |{" "}
              <Link
                href="/accessibility"
                className="rounded-sm text-text-link-default underline underline-offset-2 hover:text-text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
              >
                Accessibility
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
