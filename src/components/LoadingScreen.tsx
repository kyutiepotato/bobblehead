import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

/** Loading screen with soft gradient, floating particles, and an animated logo. */
export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    // Preload the hero photos so the first paint feels warm and instant.
    const assets = ["/images/photo1.jpg", "/images/photo2.jpg", "/images/photo3.jpg"];
    let loaded = 0;
    const bump = () => {
      loaded++;
      setPct(Math.round((loaded / assets.length) * 100));
    };
    assets.forEach((src) => {
      const img = new Image();
      img.onload = bump;
      img.onerror = bump;
      img.src = src;
    });
    // Guaranteed completion in <2.6s so we never stall.
    const t = window.setTimeout(() => setPct(100), 2200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (pct >= 100) {
      const t = setTimeout(() => setGone(true), 500);
      const t2 = setTimeout(() => onDone(), 1100);
      return () => {
        clearTimeout(t);
        clearTimeout(t2);
      };
    }
  }, [pct, onDone]);

  return (
    <div
      aria-hidden={gone}
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-700 ${
        gone ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ background: "var(--gradient-warm)" }}
    >
      {/* floating dots */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${6 + Math.random() * 10}px`,
              height: `${6 + Math.random() * 10}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: "color-mix(in oklab, var(--rose) 40%, transparent)",
              filter: "blur(1px)",
              animation: `petal-fall ${10 + Math.random() * 10}s linear ${-Math.random() * 10}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative text-center px-6">
        <div className="mx-auto mb-6 w-20 h-20 relative">
          <div className="absolute inset-0 rounded-full bg-[var(--gradient-sunset)] animate-pulse" />
          <div className="absolute inset-2 rounded-full bg-cream flex items-center justify-center">
            <Heart className="w-8 h-8 text-[var(--rose)]" fill="currentColor" />
          </div>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl text-ink">Open When…</h1>
        <p className="mt-3 text-sm text-muted-foreground">A little something, made just for you.</p>
        <div className="mt-8 mx-auto h-1.5 w-56 rounded-full bg-black/10 overflow-hidden">
          <div
            className="h-full bg-[var(--gradient-sunset)] transition-[width] duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-2 text-xs text-muted-foreground tabular-nums">{pct}%</div>
      </div>
    </div>
  );
}