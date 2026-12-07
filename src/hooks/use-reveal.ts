import { useEffect, useRef } from "react";

/**
 * Scroll-reveal: observes all `.rv` descendants of the returned ref and adds
 * `.in` when they enter the viewport. Re-scans when `deps` change.
 */
export function useReveal<T extends HTMLElement>(deps: unknown[] = []) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll(".rv:not(.in)");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

/** Parallax for [data-plx] elements inside the ref. */
export function useParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-plx]"));
    if (!els.length) return;
    let ticking = false;
    const plx = () => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        const mid = r.top + r.height / 2 - window.innerHeight / 2;
        el.style.transform = `translate3d(0,${(mid * parseFloat(el.dataset.plx || "0")).toFixed(1)}px,0)`;
      });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(plx);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    plx();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return ref;
}
