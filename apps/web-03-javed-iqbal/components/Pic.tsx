"use client";

import { useEffect, useRef, useState } from "react";

/** Image slot with a styled fallback, so artwork can be dropped into /public/images later. */
export default function Pic({ src, alt, className = "", fallback }: { src: string; alt: string; className?: string; fallback: string }) {
  const [bad, setBad] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setBad(true);
  }, []);
  if (bad) {
    return (
      <div role="img" aria-label={alt} className={`pic-fallback ${className}`}>
        <span>{fallback}</span>
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`} alt={alt} loading="lazy" decoding="async" onError={() => setBad(true)} className={className} />;
}
