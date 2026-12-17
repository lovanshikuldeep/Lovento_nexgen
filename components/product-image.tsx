import Image from "next/image";
import { ProductArt } from "./product-art";

/** Real photo from the API when available, otherwise an illustrated placeholder. */
export function ProductImage({
  name,
  src,
  sizes,
  priority = false,
  className = "",
}: {
  name: string;
  src: string | null;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!src) return <ProductArt name={name} className={`h-full w-full ${className}`} />;
  return (
    <Image
      src={src}
      alt={name}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
