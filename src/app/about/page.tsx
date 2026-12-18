import type { Metadata } from "next";
import React from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { AboutContent } from "@/components/about/AboutContent";
import { FaqSection } from "@/components/about/FaqSection";

export const metadata: Metadata = {
  title: "About - Karolina Kita",
  description:
    "Background, principles and career of Karolina Kita, a Senior Product Designer with a psychology degree who works on enterprise workflows and design systems.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-canvas font-sans text-text-primary antialiased selection:bg-bg-accent-brand-subtle selection:text-text-primary">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-md focus:left-md focus:z-skip focus:rounded-md focus:bg-bg-surface-raised focus:px-md focus:py-xs focus:text-label-lg focus:shadow-md print:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-interactive-focus"
      >
        Skip to main content
      </a>
      <SiteHeader activeKey="about" />
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 pb-3xl focus:outline-none lg:pb-4xl print:pb-0"
      >
        <div>
          <AboutContent />
          {/* FAQ */}
          <FaqSection />
        </div>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
