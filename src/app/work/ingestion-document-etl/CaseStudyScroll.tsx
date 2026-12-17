"use client";

import { useEffect } from "react";

/**
 * Port of the scroll script from 01-Ingestion文档ETL.html:
 * fills the top reading-progress bar and highlights the active section
 * in the case study's own top navigation.
 */
export function CaseStudyScroll() {
  useEffect(() => {
    const progress = document.querySelector<HTMLElement>("#progress");
    const nav = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".topnav a"),
    );
    const sections = nav
      .map((a) =>
        document.querySelector<HTMLElement>(a.getAttribute("href") ?? ""),
      )
      .filter((el): el is HTMLElement => el !== null);

    const update = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      if (progress) {
        progress.style.width = (max > 0 ? (d.scrollTop / max) * 100 : 0) + "%";
      }
      let current = sections[0];
      for (const s of sections) {
        if (s.getBoundingClientRect().top < 150) current = s;
      }
      nav.forEach((a) =>
        a.classList.toggle(
          "active",
          a.getAttribute("href") === "#" + (current?.id ?? ""),
        ),
      );
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return null;
}
