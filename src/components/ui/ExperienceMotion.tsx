"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { photos } from "@/data/photos";
import { useMotionEnabled } from "./MotionSettings";

const trailPhotos = [photos.property, photos.business, photos.documents, photos.mortgageHome, photos.tingoMaria];
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export default function ExperienceMotion() {
  const enabled = useMotionEnabled();
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.dataset.motion = enabled ? "on" : "off";
    if (!enabled) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let scrollFrame = 0;
    let latest: PointerEvent | undefined;
    let activeButton: HTMLElement | undefined;
    let lastRipple = 0;
    let lastTrail = 0;
    let trailIndex = 0;
    let lastTrailX = -1000;
    let lastTrailY = -1000;
    const particles = new Set<HTMLElement>();
    const hero = document.querySelector<HTMLElement>(".home-hero");
    const title = hero?.querySelector<HTMLElement>("h1");
    const story = document.querySelector<HTMLElement>(".capital-story");
    const processSections = document.querySelectorAll<HTMLElement>(".illustrated-process");

    function removeParticle(particle: HTMLElement) {
      particle.remove();
      particles.delete(particle);
    }

    function track(particle: HTMLElement, parent: HTMLElement) {
      parent.append(particle);
      particles.add(particle);
      particle.addEventListener("animationend", () => removeParticle(particle), { once: true });
    }

    function updatePointer() {
      frame = 0;
      if (!latest) return;
      const { clientX: x, clientY: y, target } = latest;
      if (!(target instanceof Element)) return;
      const button = target.closest<HTMLElement>(".button-feedback:not(:disabled)");
      if (button !== activeButton) {
        activeButton?.style.removeProperty("--mag-x");
        activeButton?.style.removeProperty("--mag-y");
        activeButton = button ?? undefined;
      }
      if (button) {
        const rect = button.getBoundingClientRect();
        button.style.setProperty("--mag-x", `${clamp((x - rect.left - rect.width / 2) * .12, -7, 7)}px`);
        button.style.setProperty("--mag-y", `${clamp((y - rect.top - rect.height / 2) * .15, -5, 5)}px`);
      }
      if (hero && title && hero.contains(target)) {
        const rect = hero.getBoundingClientRect();
        title.style.transform = `perspective(1200px) rotateY(${clamp((x - rect.left - rect.width / 2) / rect.width * 6, -3, 3)}deg) rotateX(${clamp((rect.top + rect.height / 2 - y) / rect.height * 4, -2, 2)}deg)`;
      } else if (title) title.style.removeProperty("transform");

      const now = performance.now();
      const pond = target.closest<HTMLElement>("[data-pond]");
      if (pond && now - lastRipple > 250 && particles.size < 9) {
        lastRipple = now;
        const rect = pond.getBoundingClientRect();
        const ring = document.createElement("span");
        ring.className = "pond-ripple";
        ring.setAttribute("aria-hidden", "true");
        ring.style.left = `${x - rect.left}px`;
        ring.style.top = `${y - rect.top}px`;
        track(ring, pond);
      }
      const trail = target.closest<HTMLElement>("[data-photo-trail]");
      if (trail && now - lastTrail > 180 && Math.hypot(x - lastTrailX, y - lastTrailY) > 52 && particles.size < 9) {
        lastTrail = now;
        lastTrailX = x;
        lastTrailY = y;
        const rect = trail.getBoundingClientRect();
        const image = document.createElement("span");
        image.className = "motion-photo-trail";
        image.setAttribute("aria-hidden", "true");
        const photo = trailPhotos[trailIndex++ % trailPhotos.length];
        image.style.backgroundImage = `url("/_next/image?url=${encodeURIComponent(photo.src)}&w=256&q=65")`;
        image.style.left = `${x - rect.left}px`;
        image.style.top = `${y - rect.top}px`;
        image.style.setProperty("--trail-rotate", `${(trailIndex % 3 - 1) * 9}deg`);
        track(image, trail);
      }
    }

    function pointer(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !fine.matches) return;
      latest = event;
      if (!frame) frame = requestAnimationFrame(updatePointer);
    }

    function clearPointer() {
      activeButton?.style.removeProperty("--mag-x");
      activeButton?.style.removeProperty("--mag-y");
      activeButton = undefined;
      title?.style.removeProperty("transform");
    }

    function updateScroll() {
      scrollFrame = 0;
      const viewport = window.innerHeight;
      if (story) {
        const rect = story.getBoundingClientRect();
        const progress = clamp((viewport - rect.top) / (viewport * .9), 0, 1);
        story.style.setProperty("--sunset", progress.toFixed(3));
      }
      processSections.forEach((section) => {
        const stages = section.querySelector<HTMLElement>(".process-stages");
        if (!stages) return;
        const rect = stages.getBoundingClientRect();
        const progress = clamp((viewport * .67 - rect.top) / Math.max(rect.height - viewport * .35, 1), 0, 1);
        section.style.setProperty("--liquid-progress", `${progress * 100}%`);
      });
    }

    function scroll() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
    }

    updateScroll();
    window.addEventListener("pointermove", pointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", clearPointer);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scrollFrame);
      window.removeEventListener("pointermove", pointer);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      clearPointer();
      particles.forEach(removeParticle);
      story?.style.removeProperty("--sunset");
      processSections.forEach((section) => section.style.removeProperty("--liquid-progress"));
    };
  }, [enabled, pathname]);
  return null;
}
