import gsap from "gsap";
import { JOINTS } from "./bobbleGeometry";

export class BobbleheadAnimator {
  private root: SVGSVGElement;
  private idleTl?: gsap.core.Timeline;
  private blinkTl?: gsap.core.Timeline;
  private breathTl?: gsap.core.Timeline;

  constructor(root: SVGSVGElement) { this.root = root; }
  private q(sel: string) { return this.root.querySelector<SVGGraphicsElement>(sel); }

  startIdle() {
    this.stopIdle();
    const head = this.q("#bh-head");
    const body = this.q("#bh-body");
    if (!head || !body) return;

    this.idleTl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut" } });
    this.idleTl
      .to(head, { y: -3, rotation: 2, duration: 1.6, svgOrigin: JOINTS.neck }, 0)
      .to(body, { y: -1.5, duration: 1.6 }, 0);

    this.breathTl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut" } });
    this.breathTl.to(body, { scaleY: 1.02, scaleX: 0.99, duration: 2.2, svgOrigin: JOINTS.waist });
    this.startBlink();
  }
  stopIdle() { this.idleTl?.kill(); this.blinkTl?.kill(); this.breathTl?.kill(); }

  startBlink() {
    const eyes = this.q("#bh-eyes");
    if (!eyes) return;
    this.blinkTl = gsap.timeline({ repeat: -1, repeatDelay: 3 });
    this.blinkTl.to(eyes, { scaleY: 0.05, duration: 0.08, transformOrigin: "center", yoyo: true, repeat: 1 });
  }

  // FIXED: positive rotation lifts the hand up + outward toward head height
  // instead of swinging it down and inward across the body.
  wave(): gsap.core.Timeline {
    const arm = this.q("#bh-right-arm");
    const head = this.q("#bh-head");
    const tl = gsap.timeline();
    if (arm) tl.to(arm, { rotation: 150, duration: 0.35, ease: "power2.out", svgOrigin: JOINTS.shoulderR }, 0)
      .to(arm, { rotation: 120, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut", svgOrigin: JOINTS.shoulderR })
      .to(arm, { rotation: 0, duration: 0.35, ease: "power2.inOut", svgOrigin: JOINTS.shoulderR });
    if (head) tl.to(head, { rotation: -3, duration: 0.4, yoyo: true, repeat: 1, svgOrigin: JOINTS.neck }, 0);
    return tl;
  }

  nod(): gsap.core.Timeline {
    const head = this.q("#bh-head");
    const tl = gsap.timeline();
    if (head) tl.to(head, { y: 4, duration: 0.18, ease: "sine.in", svgOrigin: JOINTS.neck })
      .to(head, { y: -2, duration: 0.22, ease: "sine.out", svgOrigin: JOINTS.neck })
      .to(head, { y: 4, duration: 0.18, ease: "sine.in", svgOrigin: JOINTS.neck })
      .to(head, { y: 0, duration: 0.22, ease: "sine.out", svgOrigin: JOINTS.neck });
    return tl;
  }

  jump(): gsap.core.Timeline {
    const tl = gsap.timeline();
    const leftLeg = this.q("#bh-left-leg");
    const rightLeg = this.q("#bh-right-leg");
    const shadow = this.q("#bh-shadow");
    tl.to(this.root, { y: -30, duration: 0.35, ease: "power2.out" }, 0)
      .to(this.root, { y: 0, duration: 0.4, ease: "bounce.out" }, 0.35);
    if (leftLeg) {
      tl.to(leftLeg, { scaleY: 0.94, duration: 0.35, svgOrigin: JOINTS.hipLeft }, 0)
        .to(leftLeg, { scaleY: 1, duration: 0.4, svgOrigin: JOINTS.hipLeft }, 0.35);
    }
    if (rightLeg) {
      tl.to(rightLeg, { scaleY: 0.94, duration: 0.35, svgOrigin: JOINTS.hipRight }, 0)
        .to(rightLeg, { scaleY: 1, duration: 0.4, svgOrigin: JOINTS.hipRight }, 0.35);
    }
    if (shadow) tl.to(shadow, { scaleX: 0.6, opacity: 0.15, duration: 0.35, transformOrigin: "center" }, 0)
      .to(shadow, { scaleX: 1, opacity: 0.35, duration: 0.5 }, 0.35);
    return tl;
  }

  blowKiss(): gsap.core.Timeline {
    const arm = this.q("#bh-right-arm");
    const mouth = this.q("#bh-mouth");
    const head = this.q("#bh-head");
    const tl = gsap.timeline();
    if (arm) tl.to(arm, { rotation: 110, duration: 0.35, ease: "power2.out", svgOrigin: JOINTS.shoulderR }, 0)
      .to(arm, { rotation: 60, duration: 0.35, ease: "sine.inOut", svgOrigin: JOINTS.shoulderR })
      .to(arm, { rotation: 0, duration: 0.4, ease: "power2.inOut", svgOrigin: JOINTS.shoulderR }, "+=0.1");
    if (mouth) tl.to(mouth, { attr: { d: "M104 122 Q110 128 116 122" }, duration: 0.25 }, 0)
      .to(mouth, { attr: { d: "M98 120 Q110 132 122 120" }, duration: 0.3 }, "+=0.4");
    if (head) tl.to(head, { rotation: -4, duration: 0.35, svgOrigin: JOINTS.neck }, 0)
      .to(head, { rotation: 0, duration: 0.4, svgOrigin: JOINTS.neck }, "+=0.1");
    return tl;
  }

  point(direction: "left" | "right" = "right"): gsap.core.Timeline {
    const arm = this.q(direction === "right" ? "#bh-left-arm" : "#bh-right-arm");
    const armOrigin = direction === "right" ? JOINTS.shoulderL : JOINTS.shoulderR;
    const head = this.q("#bh-head");
    const tl = gsap.timeline();
    const target = direction === "right" ? -75 : 75;
    if (arm) tl.to(arm, { rotation: target, duration: 0.35, ease: "power2.out", svgOrigin: armOrigin }, 0)
      .to(arm, { rotation: 0, duration: 0.5, ease: "power2.inOut", svgOrigin: armOrigin }, "+=0.9");
    if (head) tl.to(head, { rotation: direction === "right" ? 4 : -4, duration: 0.4, svgOrigin: JOINTS.neck }, 0)
      .to(head, { rotation: 0, duration: 0.4, svgOrigin: JOINTS.neck }, "+=0.9");
    return tl;
  }

  // Real alternating gait: left/right legs and opposite arms swing out of phase.
  walkIn(fromX: number = -260): gsap.core.Timeline {
    const tl = gsap.timeline();
    const leftLeg = this.q("#bh-left-leg");
    const rightLeg = this.q("#bh-right-leg");
    const leftArm = this.q("#bh-left-arm");
    const rightArm = this.q("#bh-right-arm");
    const body = this.q("#bh-body");
    const head = this.q("#bh-head");

    const travel = 1.8;
    const step = 0.3;
    const strides = Math.max(1, Math.floor(travel / (step * 2)));

    gsap.set(this.root, { x: fromX });
    tl.to(this.root, { x: 0, duration: travel, ease: "power1.inOut" }, 0);

    const swing = gsap.timeline({ repeat: strides - 1 });
    if (leftLeg && rightLeg && leftArm && rightArm && body && head) {
      swing
        // Stride A: left leg forward, right leg back — opposite arms swing to match
        .to(leftLeg, { rotation: 16, duration: step, ease: "sine.inOut", svgOrigin: JOINTS.hipLeft }, 0)
        .to(rightLeg, { rotation: -16, duration: step, ease: "sine.inOut", svgOrigin: JOINTS.hipRight }, 0)
        .to(leftArm, { rotation: -14, duration: step, ease: "sine.inOut", svgOrigin: JOINTS.shoulderL }, 0)
        .to(rightArm, { rotation: 14, duration: step, ease: "sine.inOut", svgOrigin: JOINTS.shoulderR }, 0)
        .to(body, { y: -2, duration: step / 2, ease: "sine.out" }, 0)
        .to(body, { y: 0, duration: step / 2, ease: "sine.in" }, step / 2)
        .to(head, { y: -2, rotation: 1, duration: step, ease: "sine.inOut", svgOrigin: JOINTS.neck }, 0)
        // Stride B: swap
        .to(leftLeg, { rotation: -16, duration: step, ease: "sine.inOut", svgOrigin: JOINTS.hipLeft }, step)
        .to(rightLeg, { rotation: 16, duration: step, ease: "sine.inOut", svgOrigin: JOINTS.hipRight }, step)
        .to(leftArm, { rotation: 14, duration: step, ease: "sine.inOut", svgOrigin: JOINTS.shoulderL }, step)
        .to(rightArm, { rotation: -14, duration: step, ease: "sine.inOut", svgOrigin: JOINTS.shoulderR }, step)
        .to(body, { y: -2, duration: step / 2, ease: "sine.out" }, step)
        .to(body, { y: 0, duration: step / 2, ease: "sine.in" }, step + step / 2)
        .to(head, { y: -2, rotation: -1, duration: step, ease: "sine.inOut", svgOrigin: JOINTS.neck }, step);
    }

    tl.add(swing, 0);
    tl.to(leftLeg, { rotation: 0, duration: 0.35, ease: "sine.out", svgOrigin: JOINTS.hipLeft }, travel);
    tl.to(rightLeg, { rotation: 0, duration: 0.35, ease: "sine.out", svgOrigin: JOINTS.hipRight }, travel);
    tl.to(leftArm, { rotation: 0, duration: 0.35, ease: "sine.out", svgOrigin: JOINTS.shoulderL }, travel);
    tl.to(rightArm, { rotation: 0, duration: 0.35, ease: "sine.out", svgOrigin: JOINTS.shoulderR }, travel);
    tl.to([head, body].filter(Boolean), { y: 0, rotation: 0, duration: 0.35, ease: "sine.out", svgOrigin: JOINTS.neck }, travel);
    return tl;
  }

  happy(): gsap.core.Timeline {
    const body = this.q("#bh-body");
    const head = this.q("#bh-head");
    const la = this.q("#bh-left-arm");
    const ra = this.q("#bh-right-arm");
    const mouth = this.q("#bh-mouth");
    const tl = gsap.timeline();
    if (la) tl.to(la, { rotation: -130, duration: 0.4, svgOrigin: JOINTS.shoulderL }, 0);
    if (ra) tl.to(ra, { rotation: 130, duration: 0.4, svgOrigin: JOINTS.shoulderR }, 0);
    if (body) tl.to(body, { y: -14, duration: 0.35, ease: "power2.out" }, 0).to(body, { y: 0, duration: 0.5, ease: "bounce.out" }, 0.35);
    if (head) tl.to(head, { y: -18, duration: 0.35 }, 0).to(head, { y: 0, duration: 0.5, ease: "bounce.out" }, 0.35);
    if (mouth) tl.to(mouth, { attr: { d: "M92 118 Q110 138 128 118" }, duration: 0.3 }, 0);
    if (la) tl.to(la, { rotation: 0, duration: 0.5, ease: "power2.inOut", svgOrigin: JOINTS.shoulderL }, 0.8);
    if (ra) tl.to(ra, { rotation: 0, duration: 0.5, ease: "power2.inOut", svgOrigin: JOINTS.shoulderR }, 0.8);
    return tl;
  }

  celebrate() {
    const tl = gsap.timeline();
    tl.to(this.root, { rotation: 360, duration: 0.8, ease: "power2.inOut", svgOrigin: JOINTS.groundCenter }).set(this.root, { rotation: 0 });
    return tl;
  }

  lookAt(dx: number, dy: number) {
    const rot = gsap.utils.clamp(-8, 8, dx * 8);
    const y = gsap.utils.clamp(-5, 5, dy * 5);
    const head = this.q("#bh-head");
    if (head) gsap.to(head, { rotation: rot, y, duration: 0.6, ease: "power2.out", overwrite: "auto", svgOrigin: JOINTS.neck });
  }

  squish() {
    const body = this.q("#bh-body");
    if (!body) return;
    gsap.fromTo(body, { scaleY: 0.85, scaleX: 1.1 }, { scaleY: 1, scaleX: 1, duration: 0.6, ease: "elastic.out(1,0.4)", svgOrigin: JOINTS.waist });
  }
}