"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Trượt nội dung lên khi phần tử xuất hiện trong khung nhìn. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        // Cuộn nhanh có thể gộp nhiều lần thay đổi vào một lượt gọi.
        if (!entries.some((entry) => entry.isIntersecting)) return;
        element.classList.add("in-view");
        observer.disconnect();
      },
      // Tính cả phần đã cuộn qua, để cuộn nhanh không bỏ sót nội dung.
      { threshold: 0.1, rootMargin: "100000px 0px 0px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay * 0.1}s` }}
    >
      {children}
    </div>
  );
}

/** Gọi `update` ngay, rồi mỗi khung hình có cuộn hoặc đổi cỡ màn hình. */
export function onScrollFrame(update: () => void) {
  let frame = 0;
  const run = () => {
    frame = 0;
    update();
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(run);
  };
  update();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
  };
}

/** Parallax cho hero và thanh menu hiện ra sau khi cuộn qua hero. */
export function ScrollEffects() {
  useEffect(() => {
    const hero = document.getElementById("hero");
    const photo = document.getElementById("hero-photo");
    const bar = document.getElementById("sticky-bar");
    if (!hero || !photo || !bar) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Ba khung ảnh trôi nhẹ theo chuột.
    const onPointer = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      const mx = ((event.clientX - box.left) / box.width) * 2 - 1;
      const my = ((event.clientY - box.top) / box.height) * 2 - 1;
      photo.style.setProperty("--mx", mx.toFixed(3));
      photo.style.setProperty("--my", my.toFixed(3));
    };
    hero.addEventListener("pointermove", onPointer);

    const stopScroll = onScrollFrame(() => {
      const y = Math.max(0, window.scrollY);
      const height = hero.offsetHeight;
      if (y < height + 60)
        photo.style.transform = still.matches
          ? ""
          : `translateY(${y * 0.12}px)`;
      const visible = y > height - 120;
      bar.classList.toggle("visible-bar", visible);
      bar.inert = !visible;
    });
    return () => {
      stopScroll();
      hero.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return null;
}
