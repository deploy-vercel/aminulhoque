"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/data/gallery";
import { ChevronLeft, ChevronRight, CloseIcon, ZoomIcon } from "@/components/ui/Icons";
import { toBn } from "@/data/misc";

export function PhotoGallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const open = (i: number, el: HTMLElement) => {
    lastFocus.current = el;
    setIndex(i);
  };
  const close = useCallback(() => {
    setIndex(null);
    lastFocus.current?.focus();
  }, []);
  const go = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, go]);

  const current = index === null ? null : items[index];

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 2xl:columns-4 [&>li]:mb-4">
        {items.map((item, i) => (
          <li key={item.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              aria-label={`${item.alt} - বড় করে দেখুন`}
              className="group relative block w-full overflow-hidden rounded-2xl bg-brand-100 shadow-sm"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-brand-950/80 via-transparent to-transparent p-4 text-left text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="font-medium">{item.alt}</span>
                <ZoomIcon />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ছবির লাইটবক্স"
          className="fixed inset-0 z-50 flex h-dvh flex-col bg-black/90 backdrop-blur-sm"
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx > 0 ? -1 : 1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between p-4 text-white">
            <p className="text-sm">
              {toBn(index + 1)} / {toBn(items.length)}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="বন্ধ করুন"
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/25"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => go(-1)} aria-label="আগের ছবি" className="absolute left-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25 sm:left-4">
              <ChevronLeft />
            </button>
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              priority
              className="max-h-full w-auto max-w-full rounded-lg object-contain"
            />
            <button type="button" onClick={() => go(1)} aria-label="পরের ছবি" className="absolute right-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25 sm:right-4">
              <ChevronRight />
            </button>
          </div>

          <p className="p-4 text-center text-white" onClick={(e) => e.stopPropagation()}>
            {current.alt}
          </p>
        </div>
      )}
    </>
  );
}
