import { useCallback } from "react";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

const petals: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: "transparent" },
  particles: {
    number: { value: 14 },
    color: { value: ["#f4a5b8", "#e88fa5", "#f5cfae"] },
    opacity: { value: 0.55 },
    size: { value: { min: 4, max: 10 } },
    move: { enable: true, speed: 0.7, direction: "bottom", outModes: "out" },
    rotate: { value: { min: 0, max: 360 }, animation: { enable: true, speed: 8 } },
    shape: { type: "circle" },
  },
  detectRetina: true,
};

const fireflies: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: "transparent" },
  particles: {
    number: { value: 30 },
    color: { value: ["#f6c37a", "#e89a80", "#f5cfae"] },
    opacity: { value: { min: 0.2, max: 0.7 }, animation: { enable: true, speed: 0.6, sync: false } },
    size: { value: { min: 1, max: 3 } },
    move: { enable: true, speed: 0.4, direction: "none", random: true, straight: false, outModes: "out" },
    shape: { type: "circle" },
  },
  detectRetina: true,
};

/** Wraps children in the particles engine provider (client-only via <ClientOnly> upstream). */
export function ParticlesRoot({ children }: { children: React.ReactNode }) {
  const init = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);
  return <ParticlesProvider init={init}>{children}</ParticlesProvider>;
}

export function AmbientParticles({ variant = "petals" }: { variant?: "petals" | "fireflies" }) {
  const options = variant === "fireflies" ? fireflies : petals;
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      <Particles id={`p-${variant}`} options={options} />
    </div>
  );
}
