import { useEffect, useRef, useState } from "react";
import { Howl } from "howler";

/** Custom audio player with a soft wave animation and seek. */
export function AudioPlayer({ src, title }: { src?: string; title: string }) {
  const howlRef = useRef<Howl | null>(null);
  const rafRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [dur, setDur] = useState(0);
  const [vol, setVol] = useState(0.8);

  useEffect(() => {
    if (!src) return;
    const h = new Howl({
      src: [src],
      html5: true,
      volume: vol,
      onload: () => setDur(h.duration()),
      onplay: () => tick(),
      onend: () => setPlaying(false),
    });
    howlRef.current = h;
    return () => {
      h.unload();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  const tick = () => {
    const h = howlRef.current;
    if (!h) return;
    setPos(h.seek() as number);
    rafRef.current = requestAnimationFrame(tick);
  };

  const toggle = () => {
    const h = howlRef.current;
    if (!h) return;
    if (playing) {
      h.pause();
      setPlaying(false);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    } else {
      h.play();
      setPlaying(true);
    }
  };

  const fmt = (s: number) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return `${m}:${r.toString().padStart(2, "0")}`;
  };

  return (
    <div className="glass rounded-3xl p-5 md:p-6 shadow-[var(--shadow-soft)]">
      <div className="flex items-center gap-4">
        <button
          onClick={toggle}
          disabled={!src}
          aria-label={playing ? "Pause voice message" : "Play voice message"}
          className="w-14 h-14 rounded-full bg-primary text-primary-foreground grid place-items-center
                     shadow-lg hover:scale-105 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {playing ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>
        <div className="flex-1 min-w-0">
          <div className="text-sm text-ink font-medium truncate">{title}</div>
          <div className="mt-1 flex items-center gap-3 h-6">
            {/* wave */}
            <div className="flex-1 flex items-center gap-[3px]">
              {Array.from({ length: 40 }).map((_, i) => {
                const active = dur > 0 && i / 40 < pos / dur;
                return (
                  <span
                    key={i}
                    className={`w-[3px] rounded-full transition-all ${
                      active ? "bg-primary" : "bg-primary/25"
                    }`}
                    style={{
                      height: `${
                        6 + Math.abs(Math.sin(i * 0.7)) * 14 + (playing ? Math.abs(Math.sin(Date.now() * 0.005 + i)) * 4 : 0)
                      }px`,
                    }}
                  />
                );
              })}
            </div>
            <span className="text-[11px] tabular-nums text-muted-foreground min-w-[70px] text-right">
              {fmt(pos)} / {fmt(dur)}
            </span>
          </div>
        </div>
      </div>
      {!src && (
        <p className="mt-3 text-xs text-muted-foreground">
          🎙️ Drop a voice recording into <code>letters.ts</code> to enable playback.
        </p>
      )}
      {src && (
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Vol</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={vol}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setVol(v);
              howlRef.current?.volume(v);
            }}
            className="flex-1 accent-primary"
            aria-label="Volume"
          />
        </div>
      )}
    </div>
  );
}
