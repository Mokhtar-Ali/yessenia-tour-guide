"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not(.is-in)";

/**
 * Adds the "is-in" class to every [data-reveal] element the first time it scrolls into view.
 * The "rv" class on <html> switches the hidden starting state on, so visitors with reduced motion
 * (or without JavaScript) simply see the content.
 */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("rv");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    const watched = new WeakSet<Element>();
    const watch = (el: Element) => {
      if (watched.has(el) || el.classList.contains("is-in")) return;
      watched.add(el);
      io.observe(el);
    };

    document.querySelectorAll(SELECTOR).forEach(watch);

    // Pick up elements added later, for example after a client-side navigation.
    const mo = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(SELECTOR)) watch(node);
          node.querySelectorAll(SELECTOR).forEach(watch);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
