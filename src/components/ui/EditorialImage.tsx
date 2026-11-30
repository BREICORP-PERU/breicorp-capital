import Image, { type ImageProps } from "next/image";
import type { Photo } from "@/data/photos";

export default function EditorialImage({
  photo,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
  decorative = false,
  onLoad,
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  preload?: boolean;
  decorative?: boolean;
  onLoad?: ImageProps["onLoad"];
}) {
  return (
    <div className={`editorial-image ${className}`}>
      <Image
        src={photo.src}
        alt={decorative ? "" : photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        onLoad={onLoad}
        className="object-cover"
      />
    </div>
  );
}
