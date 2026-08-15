import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { letters } from "@/data/letters";
import { EnvelopeCard } from "@/components/Envelope/EnvelopeCard";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Bobblehead } from "@/components/Bobblehead/Bobblehead";
import { ClientOnly } from "@/components/ClientOnly";
import { ParticlesRoot, AmbientParticles } from "@/components/AmbientParticles";
import { useLenis } from "@/hooks/useLenis";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Open When… — A handcrafted keepsake for you" },
      { name: "description", content: "A little collection of letters, photos, and voice notes to open whenever life feels heavy, joyful, or in between." },
      { property: "og:title", content: "Open When… — A handcrafted keepsake for you" },
      { property: "og:description", content: "Letters for every kind of day, guided by a friendly bobblehead." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const [loaded, setLoaded] = useState(false);
  const [secret, setSecret] = useState(false);
  useLenis();

  return (
    <>
      <ClientOnly>
        {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
      </ClientOnly>

      <ClientOnly>
        <ParticlesRoot>
          <HomeContent loaded={loaded} secret={secret} setSecret={setSecret} />
        </ParticlesRoot>
      </ClientOnly>

      {/* SSR fallback (no particles, no bobblehead) so first paint is fine */}
      <noscript>
        <div className="min-h-screen grid place-items-center">
          <p className="text-lg">Please enable JavaScript to open your letters.</p>
        </div>
      </noscript>
    </>
  );
}

function HomeContent({ loaded, secret, setSecret }: { loaded: boolean; secret: boolean; setSecret: (v: boolean) => void }) {
  return (
    <main className={`relative min-h-dvh transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
      <AmbientParticles variant="petals" />

      {/* Hero */}
      <section className="relative pt-16 md:pt-24 pb-10 px-6 max-w-6xl mx-auto text-center">
        <p className="hand text-2xl text-primary mb-2">for you, always</p>
        <h1 className="font-serif text-5xl md:text-7xl leading-[0.95] text-ink">
          Open&nbsp;When<span className="text-primary">…</span>
        </h1>
        <p className="mt-6 max-w-xl mx-auto text-muted-foreground text-lg leading-relaxed">
          A little keepsake box. Each envelope holds a letter, a memory, and a voice — for the exact
          moment you might need it. Take your time.
        </p>

        {/* Bobblehead sitting under the title */}
        <div className="mt-8 flex justify-center">
          {loaded && (
            <Bobblehead
              autoIntro
              onSecret={() => setSecret(true)}
            />
          )}
        </div>
      </section>

      {/* Envelope grid */}
      <section className="relative px-6 pb-24 max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-6">
          <h2 className="font-serif text-3xl md:text-4xl text-ink">Your letters</h2>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Choose one</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {letters.map((l, i) => (
            <div key={l.slug} className="animate-fade-in" style={{ animationDelay: `${i * 60}ms` }}>
              <EnvelopeCard letter={l} index={i} />
            </div>
          ))}
        </div>

        {secret && (
          <div className="mt-10 glass rounded-3xl p-6 text-center animate-fade-in">
            <p className="hand text-2xl text-primary">A hidden letter appeared…</p>
            <p className="text-ink mt-2">
              You made the little one dance. That means something. This one's just between us: <br />
              <span className="hand text-xl">"I would find you in any life, in any version of the world."</span>
            </p>
          </div>
        )}
      </section>

      <footer className="pb-10 text-center text-xs text-muted-foreground">
        Made with love
      </footer>
    </main>
  );
}
