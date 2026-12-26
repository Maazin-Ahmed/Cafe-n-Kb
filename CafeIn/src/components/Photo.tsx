import type { Photo as ImageData } from "../data/gallery";

export function Photo({
  photo,
  sizes = "(min-width: 768px) 46vw, 92vw",
  priority = false,
  className,
}: {
  photo: ImageData;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const { id, widths, alt, height } = photo;
  const url = (width: number) => "/images/" + id + "-" + width + ".webp";
  const width = widths[widths.length - 1];
  return (
    <img
      className={className}
      src={url(width)}
      srcSet={widths.map((w) => url(w) + " " + w + "w").join(", ")}
      sizes={sizes}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      alt={alt}
    />
  );
}
