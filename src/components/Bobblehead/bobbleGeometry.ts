export const VIEWBOX = { width: 220, height: 330 };

// Raw, hand-placed assets. Legs are NOT listed here — they're derived
// below from the body's width so they always stay proportional.
const ASSETS_RAW = {
  armR: { x: 56, y: 150, width: 25, height: 90 },
  armL: { x: 142, y: 150, width: 21, height: 90 },
  body: { x: 60, y: 118, width: 100, height: 93 },
  head: { x: 45, y: 0, width: 130, height: 133 },
  shadow: { cx: 110, cy: 322, rx: 52, ry: 7 },
};

// --- Legs sizing, derived instead of hardcoded ---

// Ratio of hip-width to shoulder(torso)-width. This is the ONE number to
// tune by eye — typically 0.55–0.70 for most character art. Increase to
// widen the pants, decrease to narrow them. Adjust in steps of ~0.05.
const HIP_TO_SHOULDER_RATIO = 0.92;

// TEMP: fixed at the last known-good height instead of deriving it from a
// guessed aspect ratio. Once you've measured legs.png's real pixel
// width/height, replace this with:
//   const LEGS_NATURAL_ASPECT = realWidth / realHeight;
//   const legsHeight = legsWidth / LEGS_NATURAL_ASPECT;
// so height scales proportionally with width instead of staying fixed.
const legsHeight = 152;

// How far up the legs should sit relative to the body's bottom edge, so the
// waistband tucks under the shirt hem instead of leaving a gap or overlap.
const LEG_OVERLAP_WITH_BODY = 11;

const legsWidth = ASSETS_RAW.body.width * HIP_TO_SHOULDER_RATIO;
const legsY = ASSETS_RAW.body.y + ASSETS_RAW.body.height - LEG_OVERLAP_WITH_BODY;
//const legsX = ASSETS_RAW.body.x + ASSETS_RAW.body.width / 2 - legsWidth / 2;

// Fine-tune this if the legs still look off-center after the math above —
// positive nudges right, negative nudges left. Source art often isn't
// perfectly symmetric within its own crop, so a small manual correction
// is normal. Adjust in steps of 1-2px.
const LEGS_CENTER_OFFSET = 8;

const legsX = ASSETS_RAW.body.x + ASSETS_RAW.body.width / 2 - legsWidth / 2 + LEGS_CENTER_OFFSET;

export const ASSETS = {
  ...ASSETS_RAW,
  legs: { x: legsX, y: legsY, width: legsWidth, height: legsHeight },
};

// Legs split down the middle for independent left/right animation.
export const LEG_SPLIT = {
  left: { x: ASSETS.legs.x, y: ASSETS.legs.y, width: ASSETS.legs.width / 2, height: ASSETS.legs.height + 10 },
  right: { x: ASSETS.legs.x + ASSETS.legs.width / 2, y: ASSETS.legs.y, width: ASSETS.legs.width / 2, height: ASSETS.legs.height + 10 },
};

// Joint coordinates in viewBox pixels — where each part actually attaches.
// Fed to gsap as `svgOrigin` so rotation happens around the joint, not
// each image's own bounding box.
//
// TUNING: if an arm still looks detached from the shoulder after this,
// it's this file you edit — nudge shoulderR/shoulderL's y fraction up
// or down a bit until the rotation looks anchored at the seam. Do the
// same with armR.x / armL.x if the arm sits too far from the torso.
//
// hipLeft/hipRight use width/2 (center of each leg-half) so rotation
// pivots from the anatomical hip point.
export const JOINTS = {
  hipLeft: `${LEG_SPLIT.left.x + LEG_SPLIT.left.width / 2} ${LEG_SPLIT.left.y}`,
  hipRight: `${LEG_SPLIT.right.x + LEG_SPLIT.right.width / 2} ${LEG_SPLIT.right.y}`,
  shoulderR: `${ASSETS.armR.x + ASSETS.armR.width * 0.20} ${ASSETS.armR.y + ASSETS.armR.height * 0.05}`,
  shoulderL: `${ASSETS.armL.x + ASSETS.armL.width * 0.80} ${ASSETS.armL.y + ASSETS.armL.height * 0.05}`,
  neck: `${ASSETS.body.x + ASSETS.body.width / 2} ${ASSETS.body.y}`,
  waist: `${ASSETS.body.x + ASSETS.body.width / 2} ${ASSETS.body.y + ASSETS.body.height}`,
  groundCenter: `${ASSETS.shadow.cx} ${ASSETS.shadow.cy}`,
}