import React from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { WorkSection } from "@/components/WorkSection";
import { BehindDesignSection } from "@/components/BehindDesignSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader activeKey="work" />
      <main className="flex flex-1 flex-col gap-3xl pb-3xl lg:pb-4xl">
        <HeroSection />
        <WorkSection />
        <BehindDesignSection />
        <TestimonialsSection />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
