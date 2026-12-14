"use client";

import { useEffect, useRef } from "react";

export default function EditorialMotion() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const main = marker.current?.closest("main");
    if (!main || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const illustrations = main.querySelectorAll<HTMLElement>("[data-editorial-reveal]");
    const stages = main.querySelectorAll<HTMLElement>("[data-process-stage]");
    const links = main.querySelectorAll<HTMLAnchorElement>("[data-process-nav] a");
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.setAttribute("data-editorial-entered", "");
        reveal.unobserve(target);
      });
    }, { threshold: 0.18 });

    const process = new IntersectionObserver((entries) => {
      const current = entries.find(({ isIntersecting }) => isIntersecting);
      if (!current) return;
      links.forEach((link, index) => {
        if (link.hash === `#${current.target.id}`) {
          link.setAttribute("aria-current", "step");
          link.closest<HTMLElement>("[data-process-nav]")?.style.setProperty("--process-progress", `${(index + 1) / links.length * 100}%`);
        }
        else link.removeAttribute("aria-current");
      });
    }, { threshold: 0.5 });

    function syncMotion() {
      reveal.disconnect();
      if (motion.matches) {
        illustrations.forEach((image) => {
          if (!image.hasAttribute("data-editorial-entered")) reveal.observe(image);
        });
      }
    }

    function expandLinkedStage() {
      stages.forEach((stage) => {
        if (window.location.hash === `#${stage.id}`) {
          const details = stage.querySelector("details");
          if (details) details.open = true;
        }
      });
    }

    function expandSelectedStage(event: MouseEvent) {
      const link = event.currentTarget as HTMLAnchorElement;
      if (window.location.hash === link.hash) expandLinkedStage();
    }

    syncMotion();
    expandLinkedStage();
    stages.forEach((stage) => process.observe(stage));
    links.forEach((link) => link.addEventListener("click", expandSelectedStage));
    window.addEventListener("hashchange", expandLinkedStage);
    motion.addEventListener("change", syncMotion);
    return () => {
      reveal.disconnect();
      process.disconnect();
      links.forEach((link) => link.removeEventListener("click", expandSelectedStage));
      window.removeEventListener("hashchange", expandLinkedStage);
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  return <span ref={marker} hidden />;
}
