'use client';
import React, { useEffect, useRef, useState } from "react";

/**
 * SlideIn — สไลด์เข้า/ออกทุกครั้งที่เลื่อนผ่าน viewport
 * props:
 *  - direction: "left" | "right" | "up" | "down"  (default: "left")
 *  - delay: number (ms)                            (default: 0)
 *  - onlyOnDown: boolean                           (default: false) // เล่นเฉพาะตอนเลื่อนลง
 *  - distance: number (px)                         (default: 16)     // ระยะสไลด์
 *  - duration: number (ms)                         (default: 700)    // ความเร็วอนิเมชัน
 */
export default function SlideIn({
  children,
  direction = "left",
  delay = 0,
  onlyOnDown = false,
  distance = 26,
  duration = 500,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const lastY = useRef(0);
  const isBrowser = typeof window !== "undefined";

  useEffect(() => {
    if (!isBrowser) return;
    const onScroll = () => (lastY.current = window.scrollY || 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isBrowser]);

  useEffect(() => {
    if (!isBrowser) return;
    const el = ref.current;
    if (!el) return;

    const play = (isIntersecting) => {
      const scrollingDown = (window.scrollY || 0) >= lastY.current;
      if (isIntersecting) {
        if (!onlyOnDown || scrollingDown) setVisible(true);
      } else {
        setVisible(false);
      }
    };

    // ใช้ IntersectionObserver ถ้ามี
    if ("IntersectionObserver" in window) {
      try {
        const io = new IntersectionObserver(
          (entries) => entries.forEach((e) => play(e.isIntersecting)),
          { threshold: 0.15 } // ไม่ใช้ rootMargin เพื่อกันเออเรอร์
        );
        io.observe(el);
        return () => io.disconnect();
      } catch (e) {
        // ตกไป fallback ด้านล่าง
        console.warn("SlideIn: IO failed; fallback to scroll handler.", e);
      }
    }

    // Fallback: คำนวณด้วย scroll/resize
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 0;
      const isIntersecting = r.top < vh * 0.85 && r.bottom > 0;
      play(isIntersecting);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isBrowser, onlyOnDown]);

  // สไตล์เริ่ม/จบแบบ inline (ไม่พึ่งคลาส translate ของ Tailwind)
  const hiddenTransforms = {
    left:  `translateX(-${distance}px)`,
    right: `translateX(${distance}px)`,
    up:    `translateY(-${distance}px)`,
    down:  `translateY(${distance}px)`,
  };

  const style = {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateX(0) translateY(0)" : hiddenTransforms[direction],
    transition: `transform ${duration}ms ease-out ${delay}ms, opacity ${duration}ms ease-out ${delay}ms`,
    willChange: "transform, opacity",
  };

  return (
    <div ref={ref} style={style}>
      {children}
    </div>
  );
}
