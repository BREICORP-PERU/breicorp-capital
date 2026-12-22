"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Flashlight as Icon } from "lucide-react";
import { useMotionEnabled } from "./MotionSettings";

export default function Flashlight() {
  const enabled = useMotionEnabled();
  const [active, setActive] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const on = enabled && active;
  useEffect(() => {
    if (!on) return;
    let frame = 0;
    let point = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    function update(event: PointerEvent) {
      point = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        overlay.current?.style.setProperty("--light-x", `${point.x}px`);
        overlay.current?.style.setProperty("--light-y", `${point.y}px`);
      });
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(false);
    }
    window.addEventListener("pointermove", update, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", update);
      window.removeEventListener("keydown", escape);
    };
  }, [on]);
  if (!enabled) return null;
  return <>
    <button type="button" className="flashlight-control" aria-pressed={on} onClick={() => setActive(!on)}>
      <Icon size={18} aria-hidden="true" /> {on ? "Apagar linterna" : "Explorar con linterna"}
    </button>
    {on && createPortal(<>
      <div ref={overlay} className="flashlight-overlay" aria-hidden="true" />
      <button type="button" className="flashlight-exit" onClick={() => setActive(false)}>Apagar linterna</button>
    </>, document.body)}
  </>;
}
