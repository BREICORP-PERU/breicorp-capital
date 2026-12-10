"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Play, X } from "lucide-react";

type HeroVideoProps = {
  children: ReactNode;
  src: string;
  title: string;
};

export default function HeroVideo({ children, src, title }: HeroVideoProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoId = useId();

  function showPhoto(error = "") {
    videoRef.current?.pause();
    flushSync(() => {
      setIsOpen(false);
      setMessage(error);
    });
    triggerRef.current?.focus();
  }

  function reportError(video: HTMLVideoElement) {
    if (videoRef.current === video) {
      showPhoto("No pudimos reproducir el video. Puedes volver a intentarlo.");
    }
  }

  function playVideo() {
    flushSync(() => {
      setIsOpen(true);
      setMessage("Cargando video…");
    });

    const video = videoRef.current;
    if (!video) return;

    closeRef.current?.focus();
    // Conserva la activación del usuario para la reproducción en navegadores móviles.
    video.play().catch(() => reportError(video));
  }

  return (
    <div className="hero-media">
      {children}
      {isOpen ? (
        <>
          <button
            type="button"
            ref={closeRef}
            className="hero-media-control"
            aria-controls={videoId}
            onClick={() => showPhoto()}
          >
            <X size={16} aria-hidden="true" />
            Volver a la foto
          </button>
          <video
            id={videoId}
            ref={videoRef}
            className="hero-video"
            src={src}
            aria-label={title}
            controls
            muted
            playsInline
            preload="none"
            onPlaying={() => setMessage("")}
            onError={(event) => reportError(event.currentTarget)}
          />
        </>
      ) : (
        <button
          type="button"
          ref={triggerRef}
          className="hero-media-control"
          aria-label={`Reproducir video: ${title}`}
          onClick={playVideo}
        >
          <Play size={16} aria-hidden="true" />
          Reproducir video
        </button>
      )}
      <p className="hero-media-status" role="status">{message}</p>
    </div>
  );
}
