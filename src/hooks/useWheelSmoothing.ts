import { useEffect } from "react";

export default function useWheelSmoothing() {
  useEffect(() => {
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let target = window.scrollY;
    let cur = target;
    let raf = 0;

    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.deltaMode !== 0) return;
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("textarea")
      )
        return;
      event.preventDefault();
      target += event.deltaY;
      target = Math.max(
        0,
        Math.min(
          target,
          document.documentElement.scrollHeight - window.innerHeight,
        ),
      );
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const frame = () => {
      cur += (target - cur) * 0.1;
      window.scrollTo({ top: cur, behavior: "instant" });
      if (Math.abs(target - cur) > 0.5) raf = requestAnimationFrame(frame);
      else raf = 0;
    };

    window.addEventListener("wheel", wheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", wheel);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}
