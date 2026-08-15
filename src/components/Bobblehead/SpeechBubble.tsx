import { useEffect, useState } from "react";

/** Typewriter speech bubble with soft scale + fade. */
export function SpeechBubble({ text, onDone }: { text: string; onDone?: () => void }) {
  const [shown, setShown] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setShown("");
    setVisible(false);
    const raf = requestAnimationFrame(() => setVisible(true));
    let i = 0;
    const int = window.setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(int);
        onDone?.();
      }
    }, 24);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(int);
    };
  }, [text, onDone]);

  return (
    <div
      className={`absolute -top-3 left-1/2 -translate-x-1/2 -translate-y-full z-20 max-w-[260px] w-max
        transition-all duration-300 ease-out ${
        visible ? "opacity-100 translate-y-[-100%] scale-100" : "opacity-0 translate-y-[calc(-100%+8px)] scale-95"
      }`}
      role="status"
      aria-live="polite"
    >
      <div
        className="relative rounded-[22px] px-5 py-3 text-[13.5px] leading-relaxed text-ink"
        style={{
          background: "linear-gradient(180deg, #fffaf3 0%, #fff2e4 100%)",
          boxShadow:
            "0 1px 0 rgba(255,255,255,0.7) inset, 0 -1px 0 rgba(180,120,120,0.08) inset, 0 18px 40px -18px rgba(140,60,60,0.35), 0 4px 10px -4px rgba(140,60,60,0.15)",
          border: "1px solid color-mix(in oklab, var(--rose) 12%, transparent)",
        }}
      >
        <span className="whitespace-pre-wrap font-serif">{shown}</span>
        {shown.length < text.length && (
          <span className="inline-block w-[2px] h-3.5 bg-ink/60 ml-0.5 align-middle animate-pulse" />
        )}
        {/* tail */}
        <svg
          className="absolute left-1/2 -translate-x-1/2 -bottom-3"
          width="26"
          height="14"
          viewBox="0 0 26 14"
          aria-hidden
        >
          <path
            d="M0 0 L26 0 L15 13 Q13 14 11 13 Z"
            fill="#fff2e4"
            stroke="color-mix(in oklab, var(--rose) 12%, transparent)"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
}
