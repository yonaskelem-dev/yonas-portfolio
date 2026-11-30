import { useEffect } from "react";

export const clamp = (x: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, x));

export const smoothstep = (x: number) => x * x * (3 - 2 * x);

export function useScrollLinked(
  getTarget: () => number,
  apply: (value: number) => void,
  ease: number,
) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let target = 0;
    let shown = 0;
    let running = false;
    let raf = 0;
    const frame = () => {
      const d = target - shown;
      if (Math.abs(d) > 0.0004) {
        shown += d * ease;
        apply(shown);
        raf = requestAnimationFrame(frame);
      } else {
        shown = target;
        apply(shown);
        running = false;
      }
    };
    const kick = () => {
      target = getTarget();
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    kick();
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      cancelAnimationFrame(raf);
    };
  }, [getTarget, apply, ease]);
}
