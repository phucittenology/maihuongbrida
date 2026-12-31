"use client";

import Image from "next/image";
import { useState } from "react";
import { services } from "@/lib/content";
import { Reveal } from "./motion";

export function Services() {
  const [open, setOpen] = useState<number | null>(0);
  // Giữ ảnh gần nhất khi tất cả hạng mục đều đóng.
  const [shown, setShown] = useState(0);
  const current = services[shown];

  function toggle(index: number) {
    setOpen(open === index ? null : index);
    setShown(index);
  }

  return (
    <div className="grid items-start gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
      <Reveal className="gold-frame rounded-t-full p-1.5 md:sticky md:top-22">
        <div className="relative aspect-4/5 overflow-hidden rounded-t-full">
          <Image
            key={current.image}
            src={current.image}
            alt={current.alt}
            fill
            sizes="(min-width: 768px) 500px, 100vw"
            className="fade-in object-cover object-top"
          />
        </div>
      </Reveal>
      <Reveal delay={1} className="border-t border-wine/15">
        {services.map((item, index) => {
          const isOpen = open === index;
          return (
            <div key={item.title} className="border-b border-wine/15">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`dich-vu-${index}`}
                  onClick={() => toggle(index)}
                  className="flex w-full cursor-pointer items-baseline gap-4 py-6 text-left font-serif text-2xl font-semibold text-wine-deep hover:text-wine sm:text-[1.7rem]"
                >
                  <span
                    aria-hidden
                    className="text-[1.4rem] font-bold text-gold"
                  >
                    0{index + 1}
                  </span>
                  <span className="flex-1">{item.title}</span>
                  <span
                    aria-hidden
                    className={`font-sans text-xl font-normal text-wine transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
              </h3>
              <div
                id={`dich-vu-${index}`}
                className={`grid transition-all duration-350 ${isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-prose pb-6 leading-7 text-muted sm:pl-10">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </div>
  );
}
