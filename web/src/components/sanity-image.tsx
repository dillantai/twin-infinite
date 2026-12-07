import Image from "next/image";

import { urlFor } from "@/sanity/lib/image";

type SanityImageValue = {
  alt: string | null;
  hotspot: {
    x?: number;
    y?: number;
    height?: number;
    width?: number;
  } | null;
  crop: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  } | null;
  asset: {
    _id: string;
    metadata: {
      lqip: string | null;
      dimensions: {
        width: number | null;
        height: number | null;
      } | null;
    } | null;
  } | null;
};

export function SanityImage({
  image,
  className,
  sizes,
  fill = false,
}: {
  image: SanityImageValue;
  className?: string;
  sizes?: string;
  fill?: boolean;
}) {
  if (!image.asset?._id) return null;

  const width = image.asset.metadata?.dimensions?.width ?? 800;
  const height = image.asset.metadata?.dimensions?.height ?? 450;
  const src = urlFor(image).width(width).height(height).url();
  if (!src) return null;

  const hotspot = image.hotspot;
  const objectPosition =
    hotspot?.x != null && hotspot?.y != null
      ? `${hotspot.x * 100}% ${hotspot.y * 100}%`
      : undefined;

  return (
    <Image
      className={className}
      src={src}
      alt={image.alt ?? ""}
      sizes={sizes}
      style={objectPosition ? { objectPosition } : undefined}
      {...(fill ? { fill: true } : { width, height })}
    />
  );
}
