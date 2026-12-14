"use client";

import { useEffect, useRef } from "react";

export default function CapitalMotion() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const story = marker.current?.closest(".capital-story");
    if (!story || !("IntersectionObserver" in window)) return;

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
              { scale: 0.7, opacity: 0 },
              { scale: 1.2, opacity: 1, ease: "power2.out", scrollTrigger: trigger });
            gsap.fromTo(scene.querySelector(".capital-scene-parallax"),
              { y: -60 },
              { y: 60, ease: "none", scrollTrigger: { ...trigger } });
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
  }, []);

  return <span hidden ref={marker} />;
}
