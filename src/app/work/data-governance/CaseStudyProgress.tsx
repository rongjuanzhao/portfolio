"use client";

import { useEffect } from "react";

/**
 * Port of the scroll script from 02-数据治理作品.html:
 * fills the top reading-progress bar.
 */
export function CaseStudyProgress() {
  useEffect(() => {
    const progress = document.getElementById("progress");

    const update = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      if (progress) {
        progress.style.width = (max > 0 ? (d.scrollTop / max) * 100 : 0) + "%";
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return null;
}
