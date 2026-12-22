"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Heart, Search, X } from "lucide-react";
import GuideCard, { type GuidePreview } from "./GuideCard";

const key = "breicorp-saved-guides";
const change = "breicorp-saved-guides-change";

function subscribe(callback: () => void) {
  window.addEventListener(change, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(change, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSaved() {
  try { return localStorage.getItem(key) ?? "[]"; } catch { return "[]"; }
}

function parse(value: string): string[] {
  try {
    const result: unknown = JSON.parse(value);
    return Array.isArray(result) ? result.filter((item): item is string => typeof item === "string") : [];
  } catch { return []; }
}

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export default function GuideLibrary({ guides }: { guides: GuidePreview[] }) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState(false);
  const [temporary, setTemporary] = useState<string | null>(null);
  const stored = useSyncExternalStore(subscribe, getSaved, () => "[]");
  const saved = parse(temporary ?? stored);
  const search = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const filtered = guides.filter((guide) => (!favorites || saved.includes(guide.slug)) &&
    normalize(`${guide.title} ${guide.summary} ${guide.category}`).includes(normalize(query)));

  function toggle(slug: string) {
    const current = parse(temporary ?? getSaved());
    const value = JSON.stringify(current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]);
    try { localStorage.setItem(key, value); setTemporary(null); } catch { setTemporary(value); }
    window.dispatchEvent(new Event(change));
  }

  return <>
    <div className="guide-tools">
      <div className="guide-search" data-expanded={expanded}>
        <button ref={trigger} type="button" className="guide-tool-button" aria-label={expanded ? "Cerrar buscador" : "Buscar guías"}
          aria-controls="guide-search-input" aria-expanded={expanded} onClick={() => {
            setExpanded(!expanded);
            if (!expanded) requestAnimationFrame(() => search.current?.focus());
            else setQuery("");
          }}>
          {expanded ? <X size={20} aria-hidden="true" /> : <Search size={20} aria-hidden="true" />}
          <span className="guide-search-label">{expanded ? "Cerrar" : "Buscar guías"}</span>
        </button>
        <div className="guide-search-field" inert={!expanded}>
          <input ref={search} id="guide-search-input" type="search" value={query} placeholder="Buscar por tema o palabra"
            aria-label="Buscar guías por tema o palabra" onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") { setQuery(""); setExpanded(false); trigger.current?.focus(); }
            }} />
        </div>
      </div>
      <button type="button" className="guide-tool-button" aria-pressed={favorites} onClick={() => setFavorites(!favorites)}>
        <Heart size={19} aria-hidden="true" /> Guardadas ({saved.filter((slug) => guides.some((guide) => guide.slug === slug)).length})
      </button>
    </div>
    {(query || favorites) && <p className="guide-results" role="status">{filtered.length} {filtered.length === 1 ? "guía" : "guías"}</p>}
    <div className="guide-library">
      {filtered.map((guide) => <GuideCard key={guide.slug} guide={guide} favorite={saved.includes(guide.slug)}
        onFavorite={() => toggle(guide.slug)} />)}
    </div>
    {filtered.length === 0 && <p className="guide-results">No se encontraron guías. <button type="button" className="underline" onClick={() => { setQuery(""); setFavorites(false); }}>Ver todas las guías</button></p>}
  </>;
}
