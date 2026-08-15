import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Film, Heart } from "lucide-react";
import { findLetter, letters, type Letter } from "@/data/letters";
import { Gallery } from "@/components/Gallery/Gallery";
import { AudioPlayer } from "@/components/AudioPlayer/AudioPlayer";
import { Bobblehead } from "@/components/Bobblehead/Bobblehead";
import { ClientOnly } from "@/components/ClientOnly";
import { ParticlesRoot, AmbientParticles } from "@/components/AmbientParticles";
import { useLenis } from "@/hooks/useLenis";
import { bobbleBus } from "@/lib/bobbleBus";

export const Route = createFileRoute("/letter/$slug")({
  loader: ({ params }) => {
    const letter = findLetter(params.slug);
    if (!letter) throw notFound();
    return { letter };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.letter?.title ?? "A letter for you";
    return {
      meta: [
        { title: `${title} · Open When…` },
        { name: "description", content: loaderData?.letter?.body?.[0]?.slice(0, 155) ?? "A letter for you." },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData?.letter?.body?.[0]?.slice(0, 155) ?? "" },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: LetterPage,
});

function LetterPage() {
  const { letter } = Route.useLoaderData() as { letter: Letter };
  const nav = useNavigate();
  useLenis();

  const Icon = letter.icon;

  const [opened, setOpened] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const paperRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);

  // envelope-opening intro animation
  useEffect(() => {
    const t = setTimeout(() => {
      setOpened(true);
      bobbleBus.say("There it is. Read slowly, okay?", "point");
    }, 1300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (opened && paperRef.current) {
      gsap.fromTo(
        paperRef.current,
        { y: 40, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" }
      );
    }
  }, [opened]);

  // reading progress + hero parallax
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0);
      if (heroImgRef.current) {
        heroImgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.15}px, 0) scale(1.05)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const idx = letters.findIndex((l) => l.slug === letter.slug);
  const prev = letters[(idx - 1 + letters.length) % letters.length];
  const next = letters[(idx + 1) % letters.length];

  return (
    <ClientOnly fallback={<div className="min-h-dvh" />}>
      <ParticlesRoot>
        <main
          className="relative min-h-dvh"
          style={{
            background: `radial-gradient(1200px 500px at 50% -10%, ${letter.color}55, transparent 70%), var(--gradient-warm)`,
          }}
        >
          <AmbientParticles variant="fireflies" />

          {/* Envelope opening overlay */}
          {!opened && (
            <div className="fixed inset-0 z-50 grid place-items-center bg-cream/80 backdrop-blur-sm">
              <div className="relative w-64 h-40">
                <div
                  className="absolute inset-0 rounded-lg shadow-2xl"
                  style={{ background: `linear-gradient(135deg, ${letter.color}, ${letter.color}88)` }}
                />
                <div
                  className="absolute inset-x-0 top-0 h-1/2 origin-top"
                  style={{
                    background: `linear-gradient(180deg, ${letter.color}dd, ${letter.color}88)`,
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    animation: "seal-break 1.2s ease-out forwards",
                  }}
                />
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full grid place-items-center"
                  style={{
                    background: "radial-gradient(circle at 30% 30%, #d0455a, #7a1a2a)",
                    color: "#f7d97c",
                    animation: "seal-break 0.9s ease-in forwards",
                  }}
                >
                  <Icon size={26} strokeWidth={2} />
                </div>
              </div>
            </div>
          )}

          {/* Top nav + reading progress ribbon */}
          <nav className="sticky top-0 z-30 backdrop-blur-md bg-cream/70 border-b border-black/5">
            <div className="max-w-4xl mx-auto flex items-center justify-between px-4 py-3">
              <Link
                to="/letter/$slug"
                params={{ slug: prev.slug }}
                className="text-sm text-ink hover:text-primary transition"
                aria-label={`Previous letter: ${prev.title}`}
                onMouseEnter={() => bobbleBus.say("Going backwards? That's okay.")}
              >
                ← Previous
              </Link>
              <Link to="/" className="hand text-xl text-primary">home</Link>
              <Link
                to="/letter/$slug"
                params={{ slug: next.slug }}
                className="text-sm text-ink hover:text-primary transition"
                aria-label={`Next letter: ${next.title}`}
                onMouseEnter={() => bobbleBus.say("There's more waiting.")}
              >
                Next →
              </Link>
            </div>
            <div
              className="h-[3px] bg-gradient-to-r from-[var(--rose)] via-[var(--gold)] to-[var(--rose)] origin-left transition-transform duration-150"
              style={{ transform: `scaleX(${progress})` }}
              aria-hidden
            />
          </nav>

          {/* Hero image */}
          <section className="relative max-w-4xl mx-auto px-4 pt-8">
            <div className="relative rounded-3xl overflow-hidden shadow-[var(--shadow-warm)] aspect-[16/9]">
              <img
                ref={heroImgRef}
                src={letter.cover}
                alt={letter.title}
                width={1024}
                height={576}
                className="w-full h-full object-cover will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="hand text-2xl text-cream/90 drop-shadow">a letter</p>
                <h1 className="font-serif text-3xl md:text-5xl text-cream leading-tight drop-shadow-lg">{letter.title}</h1>
              </div>
            </div>
          </section>

          {/* Letter body */}
          <section ref={paperRef} className="relative max-w-3xl mx-auto px-4 mt-10">
            <article className="paper rounded-2xl p-8 md:p-14 relative">
              <div className="hand text-4xl text-primary mb-6">Dear you,</div>
              {letter.body.map((p, i) => (
                <p
                  key={i}
                  className="font-serif text-lg md:text-xl text-ink leading-relaxed mb-5 animate-fade-in"
                  style={{ animationDelay: `${300 + i * 250}ms`, animationFillMode: "backwards" }}
                >
                  {p}
                </p>
              ))}
              <div className="hand text-3xl text-primary mt-8 flex items-center justify-end gap-2">
                — always yours <Heart size={22} fill="currentColor" strokeWidth={0} />
              </div>

              {/* Hidden interaction: click the seal icon in the corner */}
              <button
                aria-label="A little surprise"
                onClick={() => setHidden(true)}
                className="absolute top-4 right-4 opacity-60 hover:opacity-100 hover:scale-125 transition text-primary"
                title={letter.hiddenHint}
              >
                <Icon size={24} strokeWidth={2} />
              </button>
              {hidden && (
                <div className="mt-8 p-5 rounded-2xl border border-primary/30 bg-primary/5 animate-fade-in">
                  <p className="hand text-xl text-primary">psst… you found it.</p>
                  <p className="text-ink mt-1">{letter.hiddenMessage}</p>
                </div>
              )}
            </article>
          </section>

          {/* Memories */}
          <section className="max-w-4xl mx-auto px-4 mt-16">
            <h2 className="font-serif text-2xl md:text-3xl text-ink mb-5">Little memories</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {letter.memories.map((m) => (
                <details
                  key={m.title}
                  className="group glass rounded-2xl p-5 cursor-pointer transition hover:-translate-y-0.5"
                  onToggle={(e) => {
                    if ((e.currentTarget as HTMLDetailsElement).open) {
                      bobbleBus.say("Oh, I remember that one.", "nod");
                    }
                  }}
                >
                  <summary className="list-none flex items-center justify-between font-serif text-lg text-ink">
                    {m.title}
                    <span className="text-primary text-2xl leading-none transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 text-ink/80 leading-relaxed">{m.text}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Gallery */}
          {letter.photos.length > 0 && (
            <section className="max-w-5xl mx-auto px-4 mt-16">
              <h2 className="font-serif text-2xl md:text-3xl text-ink mb-6">Moments</h2>
              <Gallery id={`gal-${letter.slug}`} photos={letter.photos} />
            </section>
          )}

          {/* Audio + Video */}
          <section className="max-w-4xl mx-auto px-4 mt-16 grid md:grid-cols-2 gap-6">
            <AudioPlayer src={letter.audio} title="A voice note, just for you" />
            <div className="glass rounded-3xl p-5 md:p-6 shadow-[var(--shadow-soft)]">
              <div className="text-sm text-ink font-medium mb-3">A little video</div>
              {letter.video ? (
                <video
                  src={letter.video}
                  controls
                  className="w-full rounded-2xl aspect-video bg-black"
                  playsInline
                />
              ) : (
                <div className="w-full rounded-2xl aspect-video bg-black/5 grid place-items-center text-muted-foreground text-sm text-center px-6 gap-2 flex-col flex">
                  <Film size={28} strokeWidth={1.5} />
                  <span>Add a video URL in <code>letters.ts</code> to show one here.</span>
                </div>
              )}
            </div>
          </section>

          {/* Quote */}
          <section className="max-w-2xl mx-auto px-6 mt-16 text-center">
            <blockquote className="font-serif text-2xl md:text-3xl text-ink italic leading-snug">
              "{letter.quote}"
            </blockquote>
          </section>

          {/* Bottom nav */}
          <section className="max-w-4xl mx-auto px-4 mt-16 mb-24 grid grid-cols-3 gap-3">
            <button
              onClick={() => nav({ to: "/letter/$slug", params: { slug: prev.slug } })}
              className="glass rounded-2xl p-4 text-left hover:-translate-y-0.5 transition"
            >
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Previous</div>
              <div className="font-serif text-ink truncate">{prev.title.replace("Open when ", "")}</div>
            </button>
            <Link to="/" className="glass rounded-2xl p-4 text-center hover:-translate-y-0.5 transition grid place-items-center">
              <span className="hand text-xl text-primary">home</span>
            </Link>
            <button
              onClick={() => nav({ to: "/letter/$slug", params: { slug: next.slug } })}
              className="glass rounded-2xl p-4 text-right hover:-translate-y-0.5 transition"
            >
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Next</div>
              <div className="font-serif text-ink truncate">{next.title.replace("Open when ", "")}</div>
            </button>
          </section>

          {/* Floating bobblehead companion */}
          <div className="fixed bottom-4 right-4 z-20 hidden md:block">
            <Bobblehead
              autoIntro={false}
              size={130}
              draggable
              message="I'm right here. Read as long as you need."
            />
          </div>

          {/* Mobile companion — smaller, tucked in */}
          <div className="fixed bottom-2 right-2 z-20 md:hidden">
            <Bobblehead autoIntro={false} size={90} draggable />
          </div>
        </main>
      </ParticlesRoot>
    </ClientOnly>
  );
}