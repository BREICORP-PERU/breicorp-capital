import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import EditorialImage from "./EditorialImage";
import type { Guide } from "@/data/guides";

export type GuidePreview = Pick<Guide, "slug" | "photo" | "category" | "readTime" | "title" | "summary">;

export default function GuideCard({ guide, favorite, onFavorite }: { guide: GuidePreview; favorite?: boolean; onFavorite?: () => void }) {
  return (
    <article className="solution-card">
      <Link href={`/guias/${guide.slug}`} className="solution-link" transitionTypes={["glass"]}>
        <EditorialImage photo={guide.photo} decorative sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" />
        <p className="mt-3 text-sm text-[var(--ink-muted)]">{guide.category} · {guide.readTime}</p>
        <div className="solution-title">
          <h3>{guide.title}</h3>
          <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
        </div>
      </Link>
      <div className="solution-copy"><p>{guide.summary}</p></div>
      {onFavorite && <button type="button" className="guide-favorite" aria-pressed={favorite}
        aria-label={`${favorite ? "Quitar de guardadas" : "Guardar"}: ${guide.title}`} onClick={onFavorite}>
        <span className="liquid-heart" aria-hidden="true"><Heart size={22} /><Heart size={22} className="liquid-heart-fill" /></span>
        {favorite ? "Guardada" : "Guardar guía"}
      </button>}
    </article>
  );
}
