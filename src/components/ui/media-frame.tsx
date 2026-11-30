import Image from "next/image";
import { cn } from "@/lib/utils";

/** Renders a real image when `src` is given, otherwise a tasteful placeholder. */
export function MediaFrame({
  src,
  alt = "",
  className,
  sizes = "100vw",
}: {
  src?: string;
  alt?: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "from-sand relative overflow-hidden bg-gradient-to-br via-[#c9b8a4] to-[#8d7b68]",
        className,
      )}
    >
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      )}
    </div>
  );
}
