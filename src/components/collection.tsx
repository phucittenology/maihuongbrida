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

/** Ảnh thứ hai hiện khi rê chuột, bỏ qua ảnh ghép nhiều khung. */
function hoverPhoto(item: Product) {
  return item.images.slice(1).find((src) => !src.includes("/concept-"));
}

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
              <article className="product-card group gold-frame flex w-full p-0.5">
                <div className="relative flex w-full flex-col overflow-hidden bg-linear-to-b from-white via-[#fffaf2] to-[#f5e8d4] px-4 pb-6 pt-4 text-center text-ink">
                  <button
                    type="button"
                    onClick={() => open(item)}
                    aria-label={`Xem ảnh ${item.name}`}
                    className="gold-frame relative block cursor-pointer p-1 shadow-[0_14px_28px_rgba(90,60,20,0.28)]"
                  >
                    <span className="card-shine relative block aspect-4/5 overflow-hidden border-[5px] border-cream bg-cream">
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        fill
                        sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-1000 group-hover:scale-106"
                      />
                      {hoverPhoto(item) && (
                        <Image
                          src={hoverPhoto(item)!}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover object-top opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                        />
                      )}
                    </span>
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 whitespace-nowrap gold-label px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-wine-deep shadow-[0_4px_12px_rgba(90,60,20,0.3)]">
                      {item.tag}
                    </span>
                  </button>
                  <h3 className="mt-9 font-serif text-[1.7rem] font-semibold leading-tight text-wine-deep">
                    {item.name}
                  </h3>
                  <p className="mx-auto mb-5 mt-2.5 max-w-xs text-sm leading-6 text-muted">
                    {item.description}
                  </p>
                  <p className="mb-5 mt-auto flex items-center justify-center gap-3 text-xs font-semibold text-[#7d5a24] before:h-px before:flex-1 before:bg-linear-to-r before:from-transparent before:to-gold/70 after:h-px after:flex-1 after:bg-linear-to-l after:from-transparent after:to-gold/70">
                    {item.note}
                  </p>
                  <div className="flex justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => open(item)}
                      className="btn min-h-11 flex-1 border-gold px-3 text-[#6b4a1a] hover:bg-gold/20"
                    >
                      {item.images.length > 1
                        ? `Xem ${item.images.length} ảnh`
                        : "Xem ảnh"}
                    </button>
                    <BookLink
                      interest={`${item.name} (${item.note})`}
                      className="btn gold-label min-h-11 flex-1 text-wine-deep hover:brightness-108 px-3"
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
