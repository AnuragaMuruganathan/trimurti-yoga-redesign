/* eslint-disable @next/next/no-img-element -- Local AVIF candidates and responsive srcSet are generated locally. */
import { imageManifest, type ImageName } from "@/generated/image-manifest";

type ResponsiveImageProps = {
  name: ImageName;
  alt: string;
  sizes?: string;
  fill?: boolean;
  className?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
};

export default function ResponsiveImage({
  name,
  alt,
  sizes = "100vw",
  fill = false,
  className = "",
  loading = "lazy",
  fetchPriority = "auto",
}: ResponsiveImageProps) {
  const image = imageManifest[name];
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      className={["responsive-image", fill ? "fill" : "", className].filter(Boolean).join(" ")}
    />
  );
}
