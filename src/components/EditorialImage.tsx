import { useApp } from "../context/AppContext";
import {
  editorialImages,
  editorialSrc,
  editorialSrcSet,
  type EditorialImageId,
} from "../data/editorialImages";

type EditorialImageProps = {
  id: EditorialImageId;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Decorative images get an empty alt so screen readers skip them. */
  decorative?: boolean;
};

export function EditorialImage({
  id,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  decorative = false,
}: EditorialImageProps) {
  const { lang } = useApp();
  const image = editorialImages[id];

  return (
    <img
      src={editorialSrc(id)}
      srcSet={editorialSrcSet(id)}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={decorative ? "" : image.alt[lang]}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}
