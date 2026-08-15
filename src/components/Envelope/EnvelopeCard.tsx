import { Link } from "@tanstack/react-router";
import type { Letter } from "@/data/letters";
import { bobbleBus } from "@/lib/bobbleBus";

const hoverLines: Record<string, string[]> = {
  default: [
    "Ooh, that one holds a good story.",
    "Take that one when you're ready.",
    "That letter is a soft one.",
    "Mm, I like that one.",
  ],
};

function pickLine(slug: string) {
  const lines = hoverLines[slug] ?? hoverLines.default;
  return lines[Math.floor(Math.random() * lines.length)];
}

/** A single envelope card with wax seal, ribbon, and a peeking letter on hover. */
export function EnvelopeCard({ letter, index }: { letter: Letter; index: number }) {
  const Icon = letter.icon;
  return (
    <Link
      to="/letter/$slug"
      params={{ slug: letter.slug }}
      className="group relative block focus:outline-none"
      style={{ animationDelay: `${index * 60}ms` }}
      onMouseEnter={() => bobbleBus.say(pickLine(letter.slug))}
      onFocus={() => bobbleBus.say(pickLine(letter.slug))}
    >
      <article
        className="relative aspect-[5/3.4] rounded-2xl overflow-hidden transition-all duration-500
                   shadow-[0_10px_30px_-15px_rgba(120,60,60,0.4)] hover:-translate-y-2 hover:rotate-[-0.6deg]
                   hover:shadow-[0_30px_60px_-20px_rgba(120,60,60,0.5)]
                   focus-visible:ring-2 focus-visible:ring-primary"
        style={{
          background: `linear-gradient(135deg, ${letter.color}22, ${letter.color}55), var(--cream)`,
          border: "1px solid color-mix(in oklab, var(--ink) 8%, transparent)",
        }}
      >
        {/* peeking letter (behind the flap) */}
        <div
          className="absolute inset-x-6 top-6 bottom-10 rounded-md bg-cream/95 px-3 py-2
                     translate-y-4 group-hover:-translate-y-3 transition-transform duration-500 ease-out
                     shadow-[0_10px_20px_-15px_rgba(120,60,60,0.5)]"
        >
          <div className="hand text-sm text-primary/80">Dear you,</div>
          <div className="mt-1 space-y-1">
            <div className="h-[3px] w-[80%] rounded bg-ink/15" />
            <div className="h-[3px] w-[60%] rounded bg-ink/15" />
            <div className="h-[3px] w-[70%] rounded bg-ink/15" />
          </div>
        </div>

        {/* envelope flap */}
        <div
          className="absolute inset-x-0 top-0 h-1/2 origin-top transition-transform duration-500
                     group-hover:[transform:rotateX(-140deg)] group-hover:translate-y-[-2px]"
          style={{
            background: `linear-gradient(180deg, ${letter.color}bb, ${letter.color}66)`,
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            transformOrigin: "top",
            transformStyle: "preserve-3d",
          }}
        />
        {/* ribbon */}
        <div className="absolute top-0 right-6 w-4 h-full bg-gradient-to-b from-[var(--rose)] to-[var(--blush)] opacity-70" />
        {/* wax seal */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none
                        transition-all duration-500 group-hover:scale-90 group-hover:-translate-y-[80%] group-hover:opacity-90">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
            style={{
              background: "radial-gradient(circle at 30% 30%, #d0455a, #7a1a2a)",
              boxShadow: "inset -3px -3px 8px rgba(0,0,0,0.4), 0 6px 12px rgba(0,0,0,0.25)",
              color: "#f7d97c",
            }}
          >
            <Icon size={22} strokeWidth={2} />
          </div>
        </div>
        {/* label */}
        <div className="absolute inset-x-0 bottom-0 p-4 pt-8 bg-gradient-to-t from-cream/95 to-transparent">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Open when</p>
          <h3 className="font-serif text-lg md:text-xl text-ink leading-tight">
            {letter.title.replace(/^Open when\s*/i, "")}
          </h3>
        </div>
      </article>
    </Link>
  );
}