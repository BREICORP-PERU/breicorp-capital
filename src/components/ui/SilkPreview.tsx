"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { Hand } from "lucide-react";
import { useMotionEnabled } from "./MotionSettings";

export default function SilkPreview({ children }: { children: ReactNode }) {
  const enabled = useMotionEnabled();
  const sheet = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; y: number; lastX: number; lastTime: number } | null>(null);

  function reset() {
    drag.current = null;
    sheet.current?.removeAttribute("data-dragging");
    sheet.current?.style.removeProperty("--silk-x");
    sheet.current?.style.removeProperty("--silk-y");
    sheet.current?.style.removeProperty("--silk-fold");
    sheet.current?.style.removeProperty("--silk-lift");
    handle.current?.style.removeProperty("--drag-tilt");
  }
  useEffect(() => { if (!enabled) reset(); }, [enabled]);

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (!enabled || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, lastX: event.clientX, lastTime: event.timeStamp };
    sheet.current?.setAttribute("data-dragging", "");
  }
  function move(event: PointerEvent<HTMLButtonElement>) {
    const from = drag.current;
    if (!from || !sheet.current) return;
    const x = Math.max(-60, Math.min(60, event.clientX - from.x));
    const y = Math.max(-38, Math.min(38, event.clientY - from.y));
    const speed = (event.clientX - from.lastX) / Math.max(8, event.timeStamp - from.lastTime);
    sheet.current.style.setProperty("--silk-x", `${x * .65}px`);
    sheet.current.style.setProperty("--silk-y", `${y * .55}px`);
    sheet.current.style.setProperty("--silk-fold", `${x * .22}deg`);
    sheet.current.style.setProperty("--silk-lift", `${Math.min(9, Math.abs(y) * .22)}%`);
    handle.current?.style.setProperty("--drag-tilt", `${Math.max(-22, Math.min(22, speed * 15))}deg`);
    drag.current = { ...from, lastX: event.clientX, lastTime: event.timeStamp };
  }

  return <div className="silk-preview">
    <div ref={sheet} className="silk-sheet">{children}</div>
    {enabled && <button type="button" ref={handle} className="silk-handle"
      aria-label="Arrastra para explorar el panorama" onPointerDown={start} onPointerMove={move}
      onPointerUp={reset} onPointerCancel={reset} onLostPointerCapture={reset}
      onClick={(event) => {
        if (event.detail === 0) sheet.current?.animate([
          { transform: "perspective(700px) rotateY(0)" },
          { transform: "perspective(700px) rotateY(8deg) translateX(12px)" },
          { transform: "perspective(700px) rotateY(0)" }
        ], { duration: 550, easing: "ease-out" });
      }}>
      <Hand size={17} aria-hidden="true" /> <span>Arrastra para explorar</span>
    </button>}
  </div>;
}
