"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  categories,
  products,
  type CategoryId,
  type Product,
} from "@/lib/content";
import { BookLink } from "./booking";
import { Reveal } from "./motion";

export function Collection() {
  const [category, setCategory] = useState<CategoryId>("all");
  const [selected, setSelected] = useState<Product>(products[0]);
  const [photo, setPhoto] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const visible = products.filter(
    (item) => category === "all" || item.category === category,
  );

  function open(product: Product) {
    setSelected(product);
    setPhoto(0);
    dialog.current?.showModal();
  }

  return (
    <>
      <div
        role="group"
        aria-label="Lọc bộ sưu tập"
        className="flex flex-wrap gap-2.5"
      >
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={category === item.id}
            onClick={() => setCategory(item.id)}
            className="min-h-11 cursor-pointer border border-gold/50 px-5 text-xs font-semibold uppercase tracking-widest text-ink/75 transition-colors hover:border-wine hover:text-wine aria-pressed:border-wine aria-pressed:bg-wine aria-pressed:text-white"
          >
            {item.label}
          </button>
        ))}
      </div>

      <ul className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, index) => (
          <li key={item.name} className="flex">
            <Reveal delay={index % 3} className="flex w-full">
              <article className="group flex w-full flex-col border border-wine/15 bg-white transition duration-350 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(40,6,16,0.12)]">
                <button
                  type="button"
                  onClick={() => open(item)}
                  aria-label={`Xem ảnh ${item.name}`}
                  className="relative block aspect-4/5 cursor-pointer overflow-hidden bg-blush"
                >
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute bottom-4 left-4 bg-wine-deep px-3 py-2 text-[11px] font-semibold uppercase tracking-widest text-gold-light">
                    {item.tag}
                  </span>
                  {item.images.length > 1 && (
                    <span className="absolute right-4 top-4 bg-white/90 px-2.5 py-1 text-xs text-ink">
                      {item.images.length} ảnh
                    </span>
                  )}
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-semibold text-wine-deep">
                    {item.name}
                  </h3>
                  <p className="mb-5 mt-2 text-sm leading-6 text-ink/75">
                    {item.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-gold/30 pt-4">
                    <span className="text-xs font-semibold text-wine">
                      {item.note}
                    </span>
                    <BookLink
                      interest={`${item.name} (${item.note})`}
                      className="btn btn-line min-h-11 shrink-0 px-4"
                    >
                      {item.action}
                    </BookLink>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`Ảnh ${selected.name}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="m-auto max-h-[94dvh] w-[min(94vw,60rem)] overflow-y-auto bg-cream text-ink backdrop:bg-black/75"
      >
        <div className="grid md:grid-cols-[1.2fr_1fr]">
          <div className="relative h-[58dvh] bg-wine-deep md:h-[80dvh]">
            <Image
              key={selected.images[photo]}
              src={selected.images[photo]}
              alt={`${selected.name}, ảnh ${photo + 1}`}
              fill
              sizes="(min-width: 768px) 520px, 94vw"
              className="object-contain"
            />
          </div>
          <div className="flex flex-col p-6 md:p-8">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="order-first min-h-11 cursor-pointer self-end text-sm text-wine underline underline-offset-4"
            >
              Đóng
            </button>
            <h3 className="font-serif text-3xl font-semibold">
              {selected.name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-wine">
              {selected.note}
            </p>
            <p className="mt-4 leading-7 text-ink/75">{selected.description}</p>
            {selected.images.length > 1 && (
              <div className="mt-6 grid grid-cols-4 gap-2">
                {selected.images.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Ảnh ${index + 1}`}
                    aria-current={photo === index}
                    onClick={() => setPhoto(index)}
                    className="relative aspect-3/4 cursor-pointer opacity-65 outline-offset-2 hover:opacity-100 aria-current:opacity-100 aria-current:outline-2 aria-current:outline-wine"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
            <BookLink
              interest={`${selected.name} (${selected.note})`}
              onClick={() => dialog.current?.close()}
              className="btn btn-wine mt-8"
            >
              {selected.action}
            </BookLink>
          </div>
        </div>
      </dialog>
    </>
  );
}
