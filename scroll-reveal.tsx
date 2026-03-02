"use client";

import { useEffect } from "react";

/**
 * Global scroll-reveal: observes every .fade-up element
 * and adds .is-visible when it enters the viewport.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const observeNewElements = () => {
      document.querySelectorAll(".fade-up:not(.is-visible)").forEach((el) => {
        observer.observe(el);
      });
    };

    // Initial observation
    observeNewElements();

    // Re-observe when DOM changes (for dynamic components)
    const mutationObserver = new MutationObserver(observeNewElements);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return null;
}
