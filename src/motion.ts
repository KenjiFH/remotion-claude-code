import { Easing, interpolate, spring } from "remotion";
import { easing } from "./theme";

// ---- Output spec ----
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = 2700; // 1:30

// ---- Scene timing (from the video script table) ----
const s = (sec: number) => Math.round(sec * FPS);
export const SCENES = {
  title: { from: s(0), duration: s(8) },
  practice: { from: s(8), duration: s(10) },
  plan: { from: s(18), duration: s(8) },
  delegate: { from: s(26), duration: s(10) },
  check: { from: s(36), duration: s(14) },
  own: { from: s(50), duration: s(10) },
  students: { from: s(60), duration: s(8) },
  disagree: { from: s(68), duration: s(10) },
  practiceLoop: { from: s(78), duration: s(12) },
} as const;

// ---- Durations in frames at 30fps ----
export const DUR = {
  fast: 6, // 200ms: icons, checkmarks
  base: 9, // 300ms: text, lower-thirds
  slow: 15, // 500ms: scene-level moves
  exit: 6, // exits are faster than enters
  transition: 12, // crossfade between scenes
  hold: 60, // minimum on-screen hold for any message (2s)
} as const;

// ---- Easings (from the Pull Request design system: merge + revert only) ----
export const EASE = {
  enter: Easing.bezier(...easing.merge), // decelerate: entrances, fills
  exit: Easing.bezier(...easing.revert), // accelerate: exits
  move: Easing.bezier(...easing.merge), // the system slides panes with merge too
} as const;

// ---- Springs: use sparingly, never on text ----
export const SPRING = {
  badge: { damping: 18, stiffness: 160, mass: 0.8 },
  soft: { damping: 200 }, // no overshoot
} as const;

// ---- Distances and stagger ----
export const DIST = { enterY: 24, lowerThirdX: 40 } as const;
export const STAGGER = { items: 6, lines: 4 } as const; // frames between siblings

// ---- Helpers (all pure functions of frame) ----
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Fade and rise in. `start` is a frame relative to the sequence. */
export const enter = (
  frame: number,
  start = 0,
  duration: number = DUR.base,
) => {
  const t = interpolate(frame, [start, start + duration], [0, 1], {
    ...clamp,
    easing: EASE.enter,
  });
  return { opacity: t, translateY: (1 - t) * DIST.enterY };
};

/** Fade and drop out. `end` is the frame the element is fully gone. */
export const exit = (
  frame: number,
  end: number,
  duration: number = DUR.exit,
) => {
  const t = interpolate(frame, [end - duration, end], [1, 0], {
    ...clamp,
    easing: EASE.exit,
  });
  return { opacity: t, translateY: (1 - t) * -DIST.enterY * 0.5 };
};

/** Enter, hold, then exit. Use for lower-thirds and captions. */
export const enterHoldExit = (frame: number, start: number, end: number) => {
  const a = enter(frame, start);
  const b = exit(frame, end);
  return {
    opacity: Math.min(a.opacity, b.opacity),
    translateY: frame < (start + end) / 2 ? a.translateY : b.translateY,
  };
};

/** Lower-third motion: slides in from the left, holds, then uses the default exit.
 *  `exitStart` is the frame the exit begins, as listed in the choreography doc. */
export const lowerThird = (frame: number, start: number, exitStart: number) => {
  const a = enter(frame, start);
  const b = exit(frame, exitStart + DUR.exit);
  return {
    opacity: Math.min(a.opacity, b.opacity),
    translateX: (1 - a.opacity) * -DIST.lowerThirdX,
    translateY: b.translateY,
  };
};

/** 0 to 1 over `duration`, clamped. For fades, fills and reveals. */
export const progress = (
  frame: number,
  start: number,
  duration: number = DUR.base,
  easingFn: (t: number) => number = EASE.enter,
) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    ...clamp,
    easing: easingFn,
  });

/** Characters of a typed command visible at `frame`: 1 per frame, or 2 when over 30 characters. */
export const typedChars = (frame: number, start: number, text: string) => {
  const perFrame = text.length > 30 ? 2 : 1;
  const frames = Math.ceil(text.length / perFrame);
  return Math.floor(
    interpolate(frame, [start, start + frames], [0, text.length], clamp),
  );
};

/** Block cursor: 15 frames on, 15 off. */
export const cursorOn = (frame: number) => Math.floor(frame / 15) % 2 === 0;

/** Scale-in for step badges. */
export const badgeIn = (frame: number, fps: number, start = 0) =>
  spring({ frame: frame - start, fps, config: SPRING.badge });

/** Start frame for the nth sibling in a staggered group. */
export const staggerStart = (
  index: number,
  base = 0,
  gap: number = STAGGER.items,
) => base + index * gap;
