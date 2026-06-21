"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export function PropertyGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function goTo(i: number) {
    setActive(i);
    resetAutoplay();
  }

  function prev() {
    setActive((i) => (i === 0 ? images.length - 1 : i - 1));
    resetAutoplay();
  }

  function next() {
    setActive((i) => (i === images.length - 1 ? 0 : i + 1));
    resetAutoplay();
  }

  function resetAutoplay() {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((i) => (i === images.length - 1 ? 0 : i + 1));
    }, 5000);
  }

  useEffect(() => {
    if (images.length <= 1) return;
    timerRef.current = setInterval(() => {
      setActive((i) => (i === images.length - 1 ? 0 : i + 1));
    }, 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [images.length]);

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-surface-container-high">
        <Image
          className="w-full h-full object-cover transition-opacity duration-500"
          src={images[active]}
          alt={`${title} — image ${active + 1}`}
          width={800}
          height={600}
          priority={active === 0}
        />

        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-all text-primary font-bold text-lg"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-all text-primary font-bold text-lg"
              aria-label="Next image"
            >
              ›
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs font-bold px-3 py-1.5 rounded-full">
              {active + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                i === active
                  ? "border-secondary opacity-100 shadow-md"
                  : "border-transparent opacity-60 hover:opacity-90"
              }`}
            >
              <Image
                className="w-full h-full object-cover"
                src={src}
                alt={`${title} thumbnail ${i + 1}`}
                width={80}
                height={80}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
