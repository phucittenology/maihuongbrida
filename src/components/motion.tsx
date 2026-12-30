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

/** Parallax cho hero và thanh menu hiện ra sau khi cuộn qua hero. */
export function ScrollEffects() {
  useEffect(() => {
    const hero = document.getElementById("hero");
    const photo = document.getElementById("hero-photo");
    const title = document.getElementById("hero-title");
    const bar = document.getElementById("sticky-bar");
    if (!hero || !photo || !title || !bar) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const height = hero.offsetHeight;
      if (y < height + 60) {
        photo.style.transform = `translateY(${y * 0.18}px) scale(${1.06 + y * 0.00018})`;
        title.style.transform = `translateY(${y * 0.14}px)`;
        title.style.opacity = String(Math.max(0.25, 1 - y / (height * 0.9)));
      }
      const visible = y > height - 120;
      bar.classList.toggle("visible-bar", visible);
      bar.inert = !visible;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
