"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gallery } from "@/lib/content";
import { onScrollFrame } from "./motion";

const columns = [0, 1, 2, 3].map((column) =>
  gallery
    .map((photo, index) => ({ ...photo, index }))
    .filter((photo) => photo.index % 4 === column),
);

export function Album() {
  const grid = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const photo = gallery[current];

  useEffect(() => {
    const root = grid.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Cột chẵn và cột lẻ trôi ngược nhau.
    return onScrollFrame(() => {
      const box = root.getBoundingClientRect();
      const view = window.innerHeight;
      if (box.bottom < -200 || box.top > view + 200) return;
      const t = (box.top + box.height / 2 - view / 2) / view;
      const shift = Math.max(-1, Math.min(1, t)) * 48;
      root.style.setProperty("--shift", `${shift.toFixed(1)}px`);
    });
  }, []);

  const step = (by: number) =>
    setCurrent((index) => (index + by + gallery.length) % gallery.length);

  return (
    <>
      <div
        ref={grid}
        className="album grid grid-cols-2 gap-3 py-12 sm:gap-5 lg:grid-cols-4"
      >
        {columns.map((photos, column) => (
          <div key={column} className="album-column space-y-3 sm:space-y-5">
            {photos.map((item) => (
              <button
                key={item.src}
                type="button"
                aria-label={`Xem ảnh lớn: ${item.alt}`}
                onClick={() => {
                  setCurrent(item.index);
                  dialog.current?.showModal();
                }}
                className="group relative block aspect-2/3 w-full cursor-zoom-in overflow-hidden"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Ảnh cưới phóng lớn"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(94vw,46rem)] bg-wine-deep text-cream backdrop:bg-[#14020a]/90"
      >
        <div className="relative h-[78dvh]">
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 736px, 94vw"
            className="fade-in object-contain"
          />
        </div>
        <div className="flex items-center justify-between gap-2 px-4 py-2 text-sm">
          <button
            type="button"
            onClick={() => step(-1)}
            className="min-h-11 cursor-pointer px-3 hover:text-gold-light"
          >
            ← Trước
          </button>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="min-h-11 cursor-pointer px-3 underline underline-offset-4 hover:text-gold-light"
          >
            Đóng
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="min-h-11 cursor-pointer px-3 hover:text-gold-light"
          >
            Sau →
          </button>
        </div>
      </dialog>
    </>
  );
}
