import { forwardRef } from "react";
import { ASSETS, LEG_SPLIT } from "./bobbleGeometry";

export const BobbleheadSVG = forwardRef<SVGSVGElement>((_, ref) => {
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
      <defs>
        <clipPath id="clip-leg-left">
          <rect x={LEG_SPLIT.left.x} y={LEG_SPLIT.left.y} width={LEG_SPLIT.left.width} height={LEG_SPLIT.left.height} />
        </clipPath>
        <clipPath id="clip-leg-right">
          <rect x={LEG_SPLIT.right.x} y={LEG_SPLIT.right.y} width={LEG_SPLIT.right.width} height={LEG_SPLIT.right.height} />
        </clipPath>
      </defs>

      {/* SHADOW */}
      <ellipse id="bh-shadow" cx={ASSETS.shadow.cx} cy={ASSETS.shadow.cy} rx={ASSETS.shadow.rx} ry={ASSETS.shadow.ry} fill="#3a2820" opacity="0.26" />

      {/* LEGS — each half is its own mini-viewport (overflow hidden) instead of
          clip-path, which avoids a browser bug where clip-path drifts once the
          parent group has a live CSS transform on it (rotation via svgOrigin). */}
      <g id="bh-left-leg">
        <svg
          x={LEG_SPLIT.left.x}
          y={LEG_SPLIT.left.y}
          width={LEG_SPLIT.left.width}
          height={LEG_SPLIT.left.height}
          viewBox={`0 0 ${LEG_SPLIT.left.width} ${LEG_SPLIT.left.height}`}
          overflow="hidden"
        >
          <image
            href="/bobble/legs.png"
            x={0}
            y={0}
            width={ASSETS.legs.width}
            height={ASSETS.legs.height}
            preserveAspectRatio="xMidYMid meet"
          />
        </svg>
      </g>
      <g id="bh-right-leg">
        <svg
          x={LEG_SPLIT.right.x}
          y={LEG_SPLIT.right.y}
          width={LEG_SPLIT.right.width}
          height={LEG_SPLIT.right.height}
          viewBox={`0 0 ${LEG_SPLIT.right.width} ${LEG_SPLIT.right.height}`}
          overflow="hidden"
        >
          <image
            href="/bobble/legs.png"
            x={-LEG_SPLIT.left.width}
            y={0}
            width={ASSETS.legs.width}
            height={ASSETS.legs.height}
            preserveAspectRatio="xMidYMid meet"
          />
        </svg>
      </g>

      {/* ARMS — behind the torso so the shoulder seam is hidden */}
      <g id="bh-right-arm">
        <image href="/bobble/arm-right.png" x={ASSETS.armR.x} y={ASSETS.armR.y} width={ASSETS.armR.width} height={ASSETS.armR.height} preserveAspectRatio="xMidYMid meet" />
      </g>
      <g id="bh-left-arm">
        <image href="/bobble/arm-left.png" x={ASSETS.armL.x} y={ASSETS.armL.y} width={ASSETS.armL.width} height={ASSETS.armL.height} preserveAspectRatio="xMidYMid meet" />
      </g>

      {/* BODY (torso only) */}
      <g id="bh-body">
        <image href="/bobble/body.png" x={ASSETS.body.x} y={ASSETS.body.y} width={ASSETS.body.width} height={ASSETS.body.height} preserveAspectRatio="xMidYMid meet" />
      </g>

      {/* HEAD (bobbles) */}
      <g id="bh-head">
        <image href="/bobble/head.png" x={ASSETS.head.x} y={ASSETS.head.y} width={ASSETS.head.width} height={ASSETS.head.height} preserveAspectRatio="xMidYMid meet" />
        <g id="bh-hair" style={{ opacity: 0 }}><rect x="110" y="20" width="1" height="1" /></g>
        <g id="bh-eyes" style={{ opacity: 0 }}><rect x="110" y="80" width="1" height="1" /></g>
        <path id="bh-mouth" d="M110 110 Q110 110 110 110" stroke="transparent" fill="none" />
      </g>
    </svg>
  );
});
BobbleheadSVG.displayName = "BobbleheadSVG";