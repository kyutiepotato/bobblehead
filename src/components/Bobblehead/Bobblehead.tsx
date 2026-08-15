import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Heart, Sparkles } from "lucide-react";
import { BobbleheadSVG } from "./BobbleheadSVG";
import { BobbleheadAnimator } from "./BobbleheadAnimator";
import { SpeechBubble } from "./SpeechBubble";
import { bobbleBus, type BobbleAction } from "@/lib/bobbleBus";

type Props = {
  message?: string;
  autoIntro?: boolean;
  size?: number;
  onSecret?: () => void;
  draggable?: boolean;
  className?: string;
};

type HeartKind = "heart" | "kiss";

const clickMessages = [
  "Hi you. Yes, you.",
  "Ready for another letter?",
  "I saved these just for you.",
  "Take your time. No rush.",
  "You're doing beautifully.",
  "I like when you visit.",
];

export function Bobblehead({
  message,
  autoIntro = true,
  size = 180,
  onSecret,
  draggable = true,
  className = "",
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [bubble, setBubble] = useState<string | null>(null);
  const [hearts, setHearts] = useState<{ id: number; x: number; kind: HeartKind }[]>([]);
  const clicks = useRef(0);
  const clickTimer = useRef<number | null>(null);
  const bubbleTimer = useRef<number | null>(null);
  const animRef = useRef<BobbleheadAnimator | null>(null);
  const typedRef = useRef("");
  const dragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const offset = useRef({ x: 0, y: 0 });

  const say = (msg: string, hold = 6000) => {
    setBubble(msg);
    if (bubbleTimer.current) window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setBubble(null), hold);
  };

  const runAction = (action: BobbleAction) => {
    const a = animRef.current;
    if (!a) return;
    switch (action) {
      case "wave": a.wave(); break;
      case "happy": a.happy(); break;
      case "jump": a.jump(); break;
      case "nod": a.nod(); break;
      case "blowKiss": a.blowKiss(); popHearts("kiss"); break;
      case "point": a.point("right"); break;
      case "celebrate": a.celebrate(); break;
    }
  };

  const popHearts = (kind: HeartKind = "heart") => {
    const id = Date.now();
    setHearts((h) => [
      ...h,
      { id, x: 0, kind },
      { id: id + 1, x: -28, kind },
      { id: id + 2, x: 28, kind },
    ]);
    setTimeout(() => setHearts((h) => h.filter((x) => x.id < id || x.id > id + 5)), 1700);
  };

  useEffect(() => {
    if (!svgRef.current) return;
    const anim = new BobbleheadAnimator(svgRef.current);
    animRef.current = anim;

    if (autoIntro) {
      const tl = anim.walkIn(-window.innerWidth * 0.4);
      tl.eventCallback("onComplete", () => {
        anim.startIdle();
        anim.wave();
        say(
          message ??
            "Hi! I made something special just for you. Whenever life feels tender or bright — open one of these.",
          10000
        );
      });
    } else {
      anim.startIdle();
      if (message) say(message, 7000);
    }

    const onMove = (e: MouseEvent) => {
      if (dragging.current) return;
      const rect = wrapRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / window.innerWidth;
      const dy = (e.clientY - cy) / window.innerHeight;
      anim.lookAt(dx, dy);
    };
    window.addEventListener("mousemove", onMove);

    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return;
      typedRef.current = (typedRef.current + e.key.toLowerCase()).slice(-16);
      if (/love|sleep|peace|hug/.test(typedRef.current)) {
        say("You typed a secret word. Here's a little something extra…", 8000);
        anim.celebrate();
        onSecret?.();
        typedRef.current = "";
      }
    };
    window.addEventListener("keydown", onKey);

    // Scroll milestones
    let lastMilestone = 0;
    const scrollMsgs = [
      "You're doing great. Keep going.",
      "Halfway. Breathe with me.",
      "Almost through — I'm proud of you.",
    ];
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h <= 0) return;
      const p = window.scrollY / h;
      const step = Math.floor(p * 4); // 0..4
      if (step > lastMilestone && step >= 1 && step <= 3) {
        lastMilestone = step;
        say(scrollMsgs[step - 1]);
        anim.nod();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Bus subscription
    const off = bobbleBus.subscribe(({ message, action }) => {
      if (action) runAction(action);
      if (message) say(message);
    });

    return () => {
      anim.stopIdle();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      off();
      if (bubbleTimer.current) window.clearTimeout(bubbleTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (message) say(message, 7000);
  }, [message]);

  const handleClick = () => {
    if (dragging.current) return;
    clicks.current += 1;
    const anim = animRef.current;
    if (!anim) return;

    if (clickTimer.current) window.clearTimeout(clickTimer.current);
    clickTimer.current = window.setTimeout(() => {
      if (clicks.current === 1) {
        const msg = clickMessages[Math.floor(Math.random() * clickMessages.length)];
        say(msg);
        anim.nod();
      } else if (clicks.current === 2) {
        anim.blowKiss();
        popHearts("kiss");
        say("Mwah.");
      } else if (clicks.current === 3) {
        anim.jump();
        say("Wheee!");
      } else if (clicks.current >= 5) {
        anim.celebrate();
        say("You found the secret! Look for a hidden letter…");
        onSecret?.();
      }
      clicks.current = 0;
    }, 380);
  };

  // Drag handlers
  const onPointerDown = (e: React.PointerEvent) => {
    if (!draggable) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragStart.current = { x: e.clientX, y: e.clientY, px: offset.current.x, py: offset.current.y };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggable) return;
    if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    if (!dragging.current && Math.hypot(dx, dy) > 6) dragging.current = true;
    if (dragging.current && wrapRef.current) {
      offset.current = { x: dragStart.current.px + dx, y: dragStart.current.py + dy };
      wrapRef.current.style.transform = `translate(${offset.current.x}px, ${offset.current.y}px)`;
    }
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!draggable) return;
    try { (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId); } catch {}
    if (dragging.current && wrapRef.current) {
      gsap.to(wrapRef.current, {
        x: 0, y: 0, duration: 1.1, ease: "elastic.out(1,0.5)",
        onUpdate: () => {
          const t = wrapRef.current!.style.transform;
          const m = /translate\(([-\d.]+)px, ([-\d.]+)px\)/.exec(t);
          if (m) offset.current = { x: parseFloat(m[1]), y: parseFloat(m[2]) };
        },
        onComplete: () => { offset.current = { x: 0, y: 0 }; },
      });
      animRef.current?.squish();
      say("Woahh", 2500);
      setTimeout(() => { dragging.current = false; }, 100);
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`relative inline-block select-none touch-none ${className}`}
      style={{ width: size, height: size * 1.4 }}
    >
      {bubble && <SpeechBubble text={bubble} />}
      <button
        onClick={handleClick}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        aria-label="Talk to your little companion"
        className={`p-0 m-0 bg-transparent border-0 ${draggable ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}
        style={{ width: size, height: size * 1.4 }}
      >
        <BobbleheadSVG ref={svgRef} />
      </button>
      {hearts.map((h) => (
        <span
          key={h.id}
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-4"
          style={{ animation: "heart-pop 1.6s ease-out forwards", ["--tx" as string]: `calc(-50% + ${h.x}px)` }}
        >
          {h.kind === "kiss" ? (
            <Sparkles size={24} fill="#f0a0c0" color="#e0729c" strokeWidth={1.5} />
          ) : (
            <Heart size={24} fill="#f06292" color="#e0567f" strokeWidth={1.5} />
          )}
        </span>
      ))}
    </div>
  );
}