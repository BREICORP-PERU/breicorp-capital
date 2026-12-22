"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import EditorialImage from "./EditorialImage";
import type { Photo } from "@/data/photos";
import { useMotionEnabled } from "./MotionSettings";

type Option = {
  label: string;
  title: string;
  description: string;
  photo: Photo;
  detail?: string;
};

export default function VisualSelector({
  label,
  options,
  sequence = false,
}: {
  label: string;
  options: readonly [Option, ...Option[]];
  sequence?: boolean;
}) {
  const [selection, setSelection] = useState<number | null>(null);
  const selected = selection ?? 0;
  const panelId = useId();
  const option = options[selected];
  const group = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const enabled = useMotionEnabled();

  useEffect(() => {
    const list = group.current;
    const marker = indicator.current;
    if (!list || !marker) return;
    function position() {
      const button = list?.querySelector<HTMLElement>('button[aria-pressed="true"]');
      if (!button || !marker || !list) return;
      const outer = list.getBoundingClientRect();
      const rect = button.getBoundingClientRect();
      const previous = Number.parseFloat(marker.style.getPropertyValue("--selector-top")) || 0;
      marker.dataset.direction = rect.top - outer.top >= previous ? "down" : "up";
      marker.style.setProperty("--selector-top", `${rect.top - outer.top}px`);
      marker.style.setProperty("--selector-bottom", `${rect.bottom - outer.top}px`);
    }
    position();
    const observer = new ResizeObserver(position);
    observer.observe(list);
    return () => observer.disconnect();
  }, [selected]);

  return (
    <div className="visual-selector">
      <div ref={group} role="group" aria-label={label} className="selector-options">
        <span ref={indicator} className="selector-motion-indicator" aria-hidden="true" />
        {options.map((item, index) => (
          <button
            type="button"
            key={item.label}
            aria-pressed={index === selected}
            aria-controls={panelId}
            onClick={() => {
              if (index !== selected) setSelection(index);
            }}
          >
            {sequence && <span className="selector-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
            <span>{item.label}</span>
            <ArrowUpRight aria-hidden="true" className="shrink-0 size-5" />
          </button>
        ))}
      </div>
      <div id={panelId} className="selector-panel">
        <div className="selector-image-reveal" key={option.photo.src} data-reveal={enabled && selection !== null}>
        <EditorialImage
          key={option.photo.src}
          photo={option.photo}
          className="selector-photo"
          onLoad={selection === null ? undefined : (event) => {
            event.currentTarget.classList.add("selector-photo-loaded");
            event.currentTarget.closest(".selector-image-reveal")?.setAttribute("data-loaded", "");
          }}
        />
        </div>
        <div aria-live="polite" aria-atomic="true" className="selector-copy">
          <h3>{option.title}</h3>
          <p>{option.description}</p>
          {option.detail && <p className="selector-detail">{option.detail}</p>}
        </div>
      </div>
    </div>
  );
}
