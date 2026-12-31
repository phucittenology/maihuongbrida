"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { looks } from "@/lib/content";
import { BookLink } from "./booking";
import { onScrollFrame } from "./motion";

/**
 * Trên máy tính: ghim màn hình, cuộn dọc thành lướt ngang.
 * Trên điện thoại hoặc khi tắt hiệu ứng: vuốt ngang bình thường.
 */
export function Lookbook() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = section.current;
    const row = track.current;
    if (!root || !row) return;
    const wide = window.matchMedia(
      "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
    );
    let stop: (() => void) | undefined;

    const setup = () => {
      stop?.();
      stop = undefined;
      root.toggleAttribute("data-pinned", wide.matches);
      root.style.height = "";
      row.style.transform = "";
      if (!wide.matches) return;
      row.scrollLeft = 0;
      const distance = () => row.scrollWidth - root.clientWidth;
      const measure = () => {
        root.style.height = `${distance() + window.innerHeight}px`;
      };
      measure();
      const unsubscribe = onScrollFrame(() => {
        const max = distance();
        const x = Math.min(max, Math.max(0, -root.getBoundingClientRect().top));
        row.style.transform = `translate3d(${-x}px, 0, 0)`;
        if (bar.current) bar.current.style.transform = `scaleX(${x / max})`;
      });
      window.addEventListener("resize", measure);
      stop = () => {
        unsubscribe();
        window.removeEventListener("resize", measure);
      };
    };

    setup();
    wide.addEventListener("change", setup);
    return () => {
      wide.removeEventListener("change", setup);
      stop?.();
    };
  }, []);

  /** Dùng phím Tab thì cuộn tới đúng mẫu đang được chọn. */
  function followFocus(target: HTMLElement) {
    const root = section.current;
    const panel = target.closest<HTMLElement>("[data-look]");
    if (!root?.hasAttribute("data-pinned") || !panel) return;
    if (!target.matches(":focus-visible")) return;
    const top = root.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + panel.offsetLeft, behavior: "instant" });
  }

  return (
    <section
      ref={section}
      id="lookbook"
      aria-labelledby="lookbook-title"
      className="lookbook bg-wine-deep text-cream"
      onFocus={(event) => followFocus(event.target)}
    >
      <div className="lookbook-stage">
        <div ref={track} className="lookbook-track">
          <div className="look-intro">
            <h2
              id="lookbook-title"
              className="font-serif text-5xl font-medium leading-[1.08] lg:text-7xl"
            >
              Bộ váy nào là của bạn?
            </h2>
            <p className="mt-6 max-w-sm leading-7 text-cream/80">
              Năm mẫu tiêu biểu tại MAI HƯƠNG Bridal. Lướt để ngắm từng phom
              dáng, rồi đặt lịch thử mẫu bạn thích.
            </p>
          </div>

          {looks.map(({ product, cover, detail, position, tone, light }) => (
            <article
              key={product.name}
              data-look
              className="look"
              style={{
                background: tone,
                color: light ? "var(--color-ink)" : "var(--color-cream)",
              }}
            >
              <div className="look-cover">
                <Image
                  src={cover}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 50vw, 86vw"
                  className="object-cover"
                  style={{ objectPosition: position ?? "top" }}
                />
              </div>
              <div className="look-body">
                <div className="look-detail">
                  <Image
                    src={detail}
                    alt=""
                    fill
                    sizes="240px"
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="font-serif text-4xl font-medium leading-[1.1] lg:text-6xl">
                  {product.name}
                </h3>
                <p className="mt-4 max-w-sm leading-7 opacity-85">
                  {product.description}
                </p>
                <p className="mt-3 text-sm font-semibold">{product.note}</p>
                <BookLink
                  interest={`${product.name} (${product.note})`}
                  className={`btn mt-7 self-start ${light ? "btn-wine" : "btn-gold"}`}
                >
                  Đặt lịch thử mẫu này
                </BookLink>
              </div>
            </article>
          ))}
        </div>
        <span aria-hidden className="lookbook-bar">
          <span ref={bar} />
        </span>
      </div>
    </section>
  );
}
