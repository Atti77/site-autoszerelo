"use client";

import Image from "next/image";
import { useState } from "react";
import { t } from "@/lib/i18n";
import type { SiteImage } from "@/lib/types";

/**
 * Fills its (relative, sized) parent. Shows a neutral drawing when the image
 * is not configured yet or fails to load.
 */
export function Picture({
  image,
  locale,
  sizes,
  priority = false,
}: {
  image?: SiteImage;
  locale: string;
  sizes: string;
  priority?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const src = image?.src;
  if (!src || src === failedSrc) return <PicturePlaceholder label={image && t(image.alt, locale)} />;
  return (
    <Image
      src={src}
      alt={t(image.alt, locale)}
      fill
      sizes={sizes}
      preload={priority}
      className="object-cover"
      onError={() => setFailedSrc(src)}
      // The image may have failed before React attached onError.
      ref={(element) => {
        if (element?.complete && element.naturalWidth === 0) setFailedSrc(src);
      }}
    />
  );
}

function PicturePlaceholder({ label }: { label?: string }) {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full bg-surface-muted"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {/* A neutral street map */}
      <g className="fill-none stroke-line" strokeWidth="10">
        <path d="M-10 60 410 20M-10 150l420-30M-10 225l420 10M70-10 110 250M210-10l10 260M330-10l-30 260" />
      </g>
      <path d="M-10 190C90 170 150 90 250 90s110-50 160-60" className="fill-none stroke-line-strong" strokeWidth="6" />
      <path d="M200 122c-16-20-24-31-24-44a24 24 0 0 1 48 0c0 13-8 24-24 44z" className="fill-accent" />
      <circle cx="200" cy="78" r="9" className="fill-surface" />
    </svg>
  );
}
