"use client";

import { useState } from "react";

/** Photo with pulse skeleton until loaded (luxury calm loading). */
export function ProductImage({
  src,
  alt,
  className = "",
  imgClassName = "",
}: {
  src?: string | null;
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (!src || error) {
    return (
      <div
        className={`bg-brand-creamDark ${className}`}
        aria-hidden
      />
    );
  }

  return (
    <div className={`relative overflow-hidden bg-brand-creamDark ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-brand-creamDark via-brand-cream to-brand-creamDark" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`w-full h-full object-cover transition duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}
