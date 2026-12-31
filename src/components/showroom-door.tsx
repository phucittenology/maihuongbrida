"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { business, heroImages } from "@/lib/content";
import { onScrollFrame } from "./motion";

/** Cửa vòm mở rộng dần thành toàn màn hình khi cuộn tới. */
export function ShowroomDoor() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let stop: (() => void) | undefined;

    const setup = () => {
      stop?.();
      stop = undefined;
      root.toggleAttribute("data-pinned", motion.matches);
      root.style.removeProperty("--p");
      if (!motion.matches) return;
      stop = onScrollFrame(() => {
        const box = root.getBoundingClientRect();
        const room = box.height - window.innerHeight;
        // Mở xong ở 80% quãng cuộn, phần còn lại để khách kịp đọc.
        const p = Math.min(1, Math.max(0, -box.top / (room * 0.8)));
        root.style.setProperty("--p", p.toFixed(4));
      });
    };

    setup();
    motion.addEventListener("change", setup);
    return () => {
      motion.removeEventListener("change", setup);
      stop?.();
    };
  }, []);

  return (
    <section ref={section} className="door bg-wine-deep text-cream">
      <div className="door-stage">
        <div aria-hidden className="door-frame gold-frame" />
        <div className="door-view">
          <Image
            src={heroImages.backdrop}
            alt="Không gian trưng bày váy cưới"
            fill
            sizes="100vw"
            className="door-photo object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-wine-deep/90 via-wine-deep/35 to-transparent" />
        </div>
        <div className="door-text">
          <h2 className="font-serif text-5xl font-medium leading-[1.08] sm:text-6xl lg:text-8xl">
            Hẹn bạn ở Ninh Kiều
          </h2>
          <p className="mt-5 text-lg leading-8">
            {business.address}
            <br />
            <a
              href={business.map}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 text-gold-light underline underline-offset-4"
            >
              Xem bản đồ
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
