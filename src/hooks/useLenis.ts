import { useEffect, useRef } from "react";
import Lenis from "lenis";

/** Global smooth scrolling with Lenis. */
export function useLenis() {
  const raf = useRef<number | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    const loop = (t: number) => {
      lenis.raf(t);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      lenis.destroy();
    };
  }, []);
}
