"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { clsx } from "clsx";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger step for grids (about 70ms each). */
  delay?: 0 | 1 | 2 | 3 | 4 | 5;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function show() {
      el?.classList.add("is-visible");
    }

    if (!document.documentElement.classList.contains("motion-ready")) {
      show();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={clsx(
        "reveal",
        delay > 0 && `reveal-delay-${delay}`,
        className
      )}
    >
      {children}
    </div>
  );
}
