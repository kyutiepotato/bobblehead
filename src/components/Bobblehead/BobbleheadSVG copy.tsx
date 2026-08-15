import { forwardRef } from "react";

/**
 * Bobblehead built from PNG layers in /public/bobble/.
 * Head, torso, two separate arms, and standing legs (pants + boots).
 * Group ids must stay in sync with BobbleheadAnimator.ts.
 */
export const BobbleheadSVG = forwardRef<SVGSVGElement>((_, ref) => {
  const pivot = { transformOrigin: "center top", transformBox: "fill-box" as const };

  return (
    <svg
      ref={ref}
      viewBox="0 0 220 330"
      width="180"
      height="270"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="A friendly bobblehead character"
      role="img"
      style={{ overflow: "visible" }}
    >
      {/* SHADOW */}
      <ellipse id="bh-shadow" cx="110" cy="322" rx="52" ry="7" fill="#3a2820" opacity="0.26" />

      {/* LEGS — single standing pants+boots image, hips at the top */}
      <g id="bh-left-leg" style={pivot}>
        <image href="/bobble/legs.png" x="75" y="200" width="70" height="120" preserveAspectRatio="xMidYMid meet" />
      </g>
      {/* placeholder so animator queries for the second leg resolve harmlessly */}
      <g id="bh-right-leg" style={{ ...pivot, opacity: 0 }}>
        <rect x="110" y="200" width="1" height="1" fill="transparent" />
      </g>

      {/* ARMS — behind the torso so the shoulder seam is hidden */}
      <g id="bh-right-arm" style={pivot}>
        <image href="/bobble/arm-right.png" x="52" y="150" width="22" height="53" preserveAspectRatio="xMidYMid meet" />
      </g>
      <g id="bh-left-arm" style={pivot}>
        <image href="/bobble/arm-left.png" x="147" y="150" width="20" height="52" preserveAspectRatio="xMidYMid meet" />
      </g>

      {/* BODY (torso only) */}
      <g id="bh-body" style={{ transformOrigin: "center bottom", transformBox: "fill-box" }}>
        <image href="/bobble/body.png" x="60" y="118" width="100" height="93" preserveAspectRatio="xMidYMid meet" />
      </g>

      {/* HEAD (bobbles) */}
      <g id="bh-head" style={{ transformOrigin: "center bottom", transformBox: "fill-box" }}>
        <image href="/bobble/head.png" x="45" y="0" width="130" height="133" preserveAspectRatio="xMidYMid meet" />
        <g id="bh-hair" style={{ opacity: 0 }}><rect x="110" y="20" width="1" height="1" /></g>
        <g id="bh-eyes" style={{ opacity: 0 }}><rect x="110" y="80" width="1" height="1" /></g>
        <path id="bh-mouth" d="M110 110 Q110 110 110 110" stroke="transparent" fill="none" />
      </g>
    </svg>
  );
});
BobbleheadSVG.displayName = "BobbleheadSVG";
