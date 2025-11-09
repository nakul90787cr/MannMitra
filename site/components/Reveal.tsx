"use client";
import React from "react";

export default function Reveal({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    el.querySelectorAll<HTMLElement>(".reveal").forEach((child) => {
      observer.observe(child);
    });
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}
