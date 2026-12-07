"use client";

import { useEffect } from "react";

/**
 * Global, dependency-free motion layer:
 * - Reveals any [data-reveal] element once it enters the viewport (single IntersectionObserver).
 * - Feeds pointer coordinates to .spotlight elements (single delegated listener, fine pointers only).
 * New nodes rendered after client navigation are picked up by a MutationObserver.
 */
export function MotionLayer() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const scan = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
        if (reduce) el.classList.add("is-in");
        else io.observe(el);
      });
    };
    scan(document);

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches("[data-reveal]")) io.observe(n);
            scan(n);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    let frame = 0;
    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse") return;
      const target = (ev.target as Element | null)?.closest<HTMLElement>(".spotlight");
      if (!target) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = target.getBoundingClientRect();
        target.style.setProperty("--mx", `${ev.clientX - r.left}px`);
        target.style.setProperty("--my", `${ev.clientY - r.top}px`);
      });
    };
    if (!reduce) document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
