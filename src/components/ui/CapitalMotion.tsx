"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useMotionEnabled } from "./MotionSettings";

const desktopQuery = "(min-width: 1024px)";
function subscribeDesktop(callback: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export default function CapitalMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const enabled = useMotionEnabled();
  const desktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(desktopQuery).matches, () => false);

  useEffect(() => {
    const story = marker.current?.closest(".capital-story");
    if (!enabled || !story || !("IntersectionObserver" in window)) return;
    if (!desktop) {
      const frames = story.querySelectorAll(".capital-scene-window");
      const enter = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.setAttribute("data-book-entered", "");
          enter.unobserve(target);
        });
      }, { threshold: .25 });
      frames.forEach((frame) => enter.observe(frame));
      return () => {
        enter.disconnect();
        frames.forEach((frame) => frame.removeAttribute("data-book-entered"));
      };
    }

    let disposed = false;
    let media: ReturnType<typeof import("gsap").gsap.matchMedia> | undefined;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"), import("gsap/ScrollTrigger"),
        ]);
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        media = gsap.matchMedia(story);
        media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          story.querySelectorAll(".capital-scene").forEach((scene) => {
            const frame = scene.querySelector(".capital-scene-window");
            if (!frame) return;
            const trigger = { trigger: frame, start: "top bottom", end: "+=600", scrub: true };
            gsap.fromTo(scene.querySelector(".capital-scene-depth"),
              { rotationY: -66, scale: 1.15, opacity: 0.35, transformOrigin: "left center" },
              { rotationY: 0, scale: 1.2, opacity: 1, ease: "power2.out", scrollTrigger: { ...trigger, end: "top 28%" } });
            gsap.fromTo(scene.querySelector(".capital-scene-parallax"),
              { y: -32 },
              { y: 32, ease: "none", scrollTrigger: { ...trigger } });
          });
        });
      } catch (error) {
        media?.revert();
        console.error("No se pudo inicializar el movimiento de la historia.", error);
      }
    }, { rootMargin: "500px" });
    observer.observe(story);

    return () => {
      disposed = true;
      observer.disconnect();
      media?.revert();
    };
  }, [desktop, enabled]);

  return <span hidden ref={marker} />;
}
