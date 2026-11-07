"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

interface Props {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}

export default function BlogImage({ src, alt, sizes, priority }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="absolute inset-0 bg-[#F5F5F7] flex flex-col items-center justify-center gap-3">
        <ImageOff size={32} strokeWidth={1.5} color="#6E6E73" />
        <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6E6E73]">
          Immagine non disponibile
        </p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "100vw"}
      priority={priority}
      unoptimized
      onError={() => setFailed(true)}
      className="object-cover"
    />
  );
}
