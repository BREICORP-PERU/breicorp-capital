import Image, { type ImageProps } from "next/image";
import type { Photo } from "@/data/photos";

export default function EditorialImage({
  photo,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
  decorative = false,
  onLoad,
  quality,
  mobileAvif,
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  preload?: boolean;
  decorative?: boolean;
  onLoad?: ImageProps["onLoad"];
  quality?: ImageProps["quality"];
  mobileAvif?: string;
}) {
  const mobileViewport = "(max-width: 767px)";
  const image = (
    <Image
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      fill
      sizes={sizes}
      loading={preload ? "eager" : undefined}
      fetchPriority={preload ? "high" : undefined}
      quality={quality}
      onLoad={onLoad}
      className="object-cover"
    />
  );

  return (
    <div className={`editorial-image ${className}`}>
      {mobileAvif && preload && (
        <link rel="preload" as="image" type="image/avif" href={mobileAvif} media={mobileViewport} fetchPriority="high" />
      )}
      {mobileAvif ? (
        <picture>
          <source media={mobileViewport} type="image/avif" srcSet={mobileAvif} />
          {image}
        </picture>
      ) : image}
    </div>
  );
}
