/**
 * PULL REQUEST — design tokens
 * Code-generated explainer: how people in tech actually use AI at work.
 * Audience: CS majors, UW Bothell. Tone: honest, practical, peer-to-peer.
 *
 * Single source of truth. Remotion-first, framework-agnostic: plain objects + pure functions,
 * no React imports. Time unit = FRAMES @ 30 fps. Space unit = px on a 1920×1080 canvas.
 *
 * The signature rule (applies everywhere):
 *   AI-written  → light purple, streams in char-by-char behind a block cursor
 *   Human-written → white / off-white, appears instantly (no fade)
 *   Deleted     → strike-through draws across, then the line collapses
 *   Accepted    → husky-purple fill sweeps under it and the text turns white
 *                 ("once you review it, you own it")
 */

/* ───────────────────────────── 1. Palette (raw) ───────────────────────────── */

export const palette = {
  // Brand — the only hues allowed outside diffs/status
  huskyPurple: '#4B2E83',
  deepPurple: '#2E1A52',
  lightPurple: '#B9A7E0',
  black: '#0D0B14',
  white: '#FFFFFF',
  offWhite: '#F4F1FA',
  // Derived neutrals (black lifted toward purple / off-white pulled toward black)
  blackRaised: '#15111F',
  inkMuted: '#A59FB5',
  // Semantic — diffs and status ONLY. Desaturated so purple stays dominant.
  green: '#86B89A',
  red: '#D98C8C',
  amber: '#D9B26A',
  greenWash: '#1C2A22',
  redWash: '#2E1A1F',
  amberWash: '#2D2516',
} as const;

/* ───────────────────────────── 2. Color roles ─────────────────────────────── */

export const color = {
  bg: palette.black,                 // canvas
  surface: palette.blackRaised,      // code panels, terminals, cards
  surfaceRaised: palette.deepPurple, // highlighted line, active pane, chat bubble (AI)
  surfaceBrand: palette.huskyPurple, // chapter cards, merge fill, selected state
  surfaceInverse: palette.white,     // rare: quote scene, do-card header

  ink: palette.offWhite,             // default text on dark
  inkStrong: palette.white,          // headings, keywords
  inkMuted: palette.inkMuted,        // labels, line numbers, comments, punctuation
  inkInverse: palette.black,         // text on white / light purple

  brand: palette.huskyPurple,
  brandDeep: palette.deepPurple,

  ai: palette.lightPurple,           // ANY AI-generated text, code, bubble outline, cursor
  aiCursor: palette.lightPurple,
  human: palette.offWhite,           // ANY human-written text
  humanStrong: palette.white,

  added: palette.green,  addedWash: palette.greenWash,     // always paired with "+"
  removed: palette.red,  removedWash: palette.redWash,     // always paired with "−" + strike
  warn: palette.amber,   warnWash: palette.amberWash,      // always paired with ▲ icon

  border: palette.deepPurple,        // structural hairlines (decorative)
  borderStrong: palette.huskyPurple, // pane edges, connectors
  borderFocus: palette.lightPurple,  // annotation rings, focus
} as const;

export type ColorRole = keyof typeof color;

/** WCAG 2.x contrast ratios (relative luminance), computed for every allowed text/background pair. */
export const contrast = [
  // fg,            bg,               ratio,  AA normal (4.5) / AA large (3)
  { fg: 'white',       bg: 'black',       ratio: 19.5, aa: true },
  { fg: 'offWhite',    bg: 'black',       ratio: 17.5, aa: true },
  { fg: 'lightPurple', bg: 'black',       ratio: 9.0,  aa: true },
  { fg: 'inkMuted',    bg: 'black',       ratio: 7.7,  aa: true },
  { fg: 'green',       bg: 'black',       ratio: 8.7,  aa: true },
  { fg: 'red',         bg: 'black',       ratio: 7.5,  aa: true },
  { fg: 'amber',       bg: 'black',       ratio: 9.8,  aa: true },
  { fg: 'huskyPurple', bg: 'black',       ratio: 1.9,  aa: false }, // NEVER text. Fills/borders only.
  { fg: 'offWhite',    bg: 'blackRaised', ratio: 16.6, aa: true },
  { fg: 'lightPurple', bg: 'blackRaised', ratio: 8.5,  aa: true },
  { fg: 'inkMuted',    bg: 'blackRaised', ratio: 7.3,  aa: true },
  { fg: 'white',       bg: 'deepPurple',  ratio: 15.2, aa: true },
  { fg: 'offWhite',    bg: 'deepPurple',  ratio: 13.6, aa: true },
  { fg: 'lightPurple', bg: 'deepPurple',  ratio: 7.0,  aa: true },
  { fg: 'inkMuted',    bg: 'deepPurple',  ratio: 5.9,  aa: true },
  { fg: 'white',       bg: 'huskyPurple', ratio: 10.4, aa: true },
  { fg: 'offWhite',    bg: 'huskyPurple', ratio: 9.3,  aa: true },
  { fg: 'lightPurple', bg: 'huskyPurple', ratio: 4.8,  aa: true },  // passes, but ≥ 36px only by house rule
  { fg: 'inkMuted',    bg: 'huskyPurple', ratio: 4.1,  aa: false }, // banned pairing
  { fg: 'black',       bg: 'lightPurple', ratio: 9.0,  aa: true },
  { fg: 'deepPurple',  bg: 'lightPurple', ratio: 7.0,  aa: true },
  { fg: 'huskyPurple', bg: 'white',       ratio: 10.4, aa: true },
  { fg: 'black',       bg: 'white',       ratio: 19.5, aa: true },
  { fg: 'offWhite',    bg: 'greenWash',   ratio: 13.4, aa: true },
  { fg: 'green',       bg: 'greenWash',   ratio: 6.6,  aa: true },
  { fg: 'offWhite',    bg: 'redWash',     ratio: 14.6, aa: true },
  { fg: 'red',         bg: 'redWash',     ratio: 6.3,  aa: true },
] as const;

/* ───────────────────────────── 3. Typography ──────────────────────────────── */

export const font = {
  /** Bricolage Grotesque — titles only. Ink-trapped, slightly irregular grotesque: reads "made by a
   *  person", not "made by a startup". Optical sizing (opsz 12–96) keeps 168px titles tight. */
  display: '"Bricolage Grotesque", "Atkinson Hyperlegible Next", sans-serif',
  /** Atkinson Hyperlegible Next — explanations & captions. Built by the Braille Institute for
   *  low-vision legibility: unambiguous I/l/1, O/0. Survives YouTube compression and phone screens. */
  sans: '"Atkinson Hyperlegible Next", "Atkinson Hyperlegible", system-ui, sans-serif',
  /** JetBrains Mono — code, terminal, labels. Tall x-height and wide apertures for 28–40px on video. */
  mono: '"JetBrains Mono", ui-monospace, monospace',
} as const;

export const googleFontsUrl =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:ital,wght@0,400;0,500;0,700;1,400&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=block';

type TypeStyle = { family: keyof typeof font; size: number; lineHeight: number; tracking: string; weight: number };

/** 1920×1080 scale. Hard floor: 28px. Ratio ≈ 1.25–1.5 stepped by hand, all multiples of 4. */
export const type: Record<string, TypeStyle> = {
  stat:     { family: 'display', size: 240, lineHeight: 0.9,  tracking: '-0.04em',  weight: 800 },
  display:  { family: 'display', size: 168, lineHeight: 0.95, tracking: '-0.035em', weight: 700 },
  h1:       { family: 'display', size: 112, lineHeight: 1.0,  tracking: '-0.03em',  weight: 700 },
  h2:       { family: 'display', size: 80,  lineHeight: 1.05, tracking: '-0.02em',  weight: 600 },
  h3:       { family: 'sans',    size: 56,  lineHeight: 1.15, tracking: '-0.01em',  weight: 700 },
  bodyL:    { family: 'sans',    size: 44,  lineHeight: 1.35, tracking: '0',        weight: 400 },
  body:     { family: 'sans',    size: 36,  lineHeight: 1.4,  tracking: '0',        weight: 400 },
  caption:  { family: 'sans',    size: 40,  lineHeight: 1.3,  tracking: '0',        weight: 500 },
  label:    { family: 'mono',    size: 28,  lineHeight: 1.2,  tracking: '0.02em',   weight: 500 },
  codeL:    { family: 'mono',    size: 40,  lineHeight: 1.45, tracking: '0',        weight: 400 },
  code:     { family: 'mono',    size: 32,  lineHeight: 1.5,  tracking: '0',        weight: 400 },
  codeS:    { family: 'mono',    size: 28,  lineHeight: 1.5,  tracking: '0',        weight: 400 },
};

export const measure = {
  prose: '52ch',      // body copy
  heading: '18ch',    // display / h1
  codeFull: 72,       // columns, full-bleed code (32px)
  codeSplit: 44,      // columns, code pane in split scene (28px)
  terminal: 64,
} as const;

export const code = {
  ligatures: false,              // students must see the literal chars they'll type: != not ≠
  fontFeatureSettings: '"liga" 0, "calt" 0, "zero" 1', // slashed zero on
  tabWidth: 2,                   // tabs render as 2 spaces; source files normalised before render
  lineNumbers: true,
  gutter: { minChars: 3, paddingRight: 24, color: color.inkMuted, activeColor: color.inkStrong },
  diffMarkerColumn: 32,          // px column left of line numbers for + / − / ▸ (AI) markers
  highlight: { bg: color.surfaceRaised, numberWeight: 700, dimOthers: false }, // full-width deep-purple row, no left bar
  maxVisibleLines: 14,           // at 32px; more = scroll or split
  wrap: false,                   // never soft-wrap; reformat source instead
} as const;

/**
 * "Authorship" syntax theme. Hue is reserved for AUTHORSHIP, so syntax is expressed with
 * weight + style, not colour. Human code = white/off-white ramp. AI code = light-purple ramp.
 */
type Tok = { color: string; weight: number; italic?: boolean };
const ramp = (strong: string, base: string, quiet: string): Record<string, Tok> => ({
  keyword:     { color: strong, weight: 700 },
  function:    { color: strong, weight: 600 },
  type:        { color: base,   weight: 600 },
  variable:    { color: base,   weight: 400 },
  property:    { color: base,   weight: 400 },
  string:      { color: base,   weight: 400, italic: true },
  number:      { color: strong, weight: 500 },
  operator:    { color: strong, weight: 400 },
  punctuation: { color: quiet,  weight: 400 },
  comment:     { color: quiet,  weight: 400, italic: true },
});
export const syntax = {
  human: ramp(palette.white, palette.offWhite, palette.inkMuted),
  ai: ramp(palette.lightPurple, palette.lightPurple, palette.lightPurple),
  error: { color: palette.red, underline: 'wavy', thickness: 3 }, // + ▲ icon in gutter
} as const;

/* ───────────────────────────── 4. Space, shape, layers ────────────────────── */

/** 8px base. Use keys, never raw numbers. */
export const space = { 0: 0, 1: 8, 2: 16, 3: 24, 4: 32, 6: 48, 8: 64, 12: 96, 16: 128, 24: 192 } as const;

/** Hard edges. 0 everywhere; 4 only for keycaps/chips so they read as "physical". */
export const radius = { none: 0, chip: 4 } as const;

/** Min 2px — 1px lines alias and vanish under YouTube compression. */
export const border = { hairline: 2, strong: 4, focus: 4, connector: 4 } as const;

/** No shadows. Depth = colour step: bg → surface → surfaceRaised → surfaceBrand. */
export const shadow = { none: 'none' } as const;

export const z = {
  background: 0, grid: 10, content: 100, codeHighlight: 150, annotation: 200,
  lowerThird: 300, chrome: 400, captions: 500, transition: 800, debug: 900,
} as const;

/* ───────────────────────────── 5. Layout ──────────────────────────────────── */

export const canvas = {
  landscape: { width: 1920, height: 1080 },
  portrait: { width: 1080, height: 1920 }, // Shorts
} as const;

/** 12 columns × 112px, 32px gutters, 112px side margins → 1696 content width. */
export const grid = {
  landscape: { columns: 12, column: 112, gutter: 32, marginX: 112, marginTop: 96, marginBottom: 160 },
  portrait: { columns: 4, column: 214, gutter: 32, marginX: 64, marginTop: 224, marginBottom: 384 },
} as const;

/** x of column n's left edge (0-based) and width of a span. */
export const col = (n: number, g = grid.landscape) => g.marginX + n * (g.column + g.gutter);
export const span = (cols: number, g = grid.landscape) => cols * g.column + (cols - 1) * g.gutter;

export const safe = {
  action: { x: 96, y: 54 },        // 5% — nothing meaningful outside
  title: { x: 112, y: 96 },        // all text lives inside (bottom reserved for captions)
  captionBand: { y: 936, height: 104 },
} as const;

/** Fixed anchors (landscape). Never move these per-scene. */
export const anchor = {
  chapterLabel: { x: 112, y: 48, align: 'left' },          // mono label, baseline-aligned with tracker
  progress: { right: 112, y: 48, align: 'right' },         // commit graph
  lowerThird: { x: 112, y: 760, width: span(7), height: 144 },
  captions: { x: 112, y: 952, width: span(10), maxLines: 2 },
} as const;
export const anchorPortrait = {
  chapterLabel: { x: 64, y: 160 },
  progress: { x: 64, y: 200, width: 952 },
  lowerThird: { x: 64, y: 1360, width: 952, height: 144 },
  captions: { x: 64, y: 1560, width: 952, maxLines: 3 },
} as const;

/** Scene templates and their slots, in grid columns (landscape). */
export const scenes = {
  chapterTitle: { bg: 'surfaceBrand', slots: { hash: [0, 4], type: [0, 3], title: [0, 10], subtitle: [0, 7] } },
  split:        { bg: 'bg', slots: { concept: [0, 5], code: [5, 7] } },
  fullCode:     { bg: 'bg', slots: { file: [0, 12], code: [0, 12], note: [8, 4] } },
  beforeAfter:  { bg: 'bg', slots: { before: [0, 6], after: [6, 6] } },
  data:         { bg: 'bg', slots: { headline: [0, 4], chart: [4, 8], source: [4, 8] } },
  quote:        { bg: 'bg', slots: { portrait: [0, 4], quote: [5, 7], attribution: [5, 7] } },
  pipeline:     { bg: 'bg', slots: { headline: [0, 12], flow: [0, 12] } },
  outro:        { bg: 'surfaceBrand', slots: { summary: [0, 7], checklist: [7, 5] } },
} as const;
export type SceneName = keyof typeof scenes;

/* ───────────────────────────── 6. Motion ──────────────────────────────────── */

export const fps = 30;
/** 90 BPM → exactly 20 frames per beat at 30 fps. Integer beats = no drift. */
export const bpm = 90;
export const framesPerBeat = (60 / bpm) * fps; // 20
export const framesPerBar = framesPerBeat * 4;  // 80

/** Three curves total, max ONE eased curve per scene (+ linear streaming). */
export const easing = {
  merge: [0.22, 1, 0.36, 1] as const,   // decelerate: entrances, fills, slides IN (easeOutQuint)
  revert: [0.64, 0, 0.78, 0] as const,  // accelerate: exits, collapses (easeInQuint)
  linear: [0, 0, 1, 1] as const,        // streaming text, strike-through draw, progress
};
// Remotion: Easing.bezier(...easing.merge)

export const duration = { instant: 0, fast: 6, base: 12, slow: 24, beat: 20, scene: 40 } as const;

export const stagger = { line: 3, item: 5, word: 2, maxItems: 6 } as const; // >6 items: reveal as a group

export const events = {
  aiGenerate: { cps: 40, codeCps: 60, cursor: 'block', cursorWidth: '0.6em', cursorBlinkFrames: 16, blinkOnlyWhenIdle: true, startDelay: 6 },
  humanInput: { duration: 0 },                         // instant. No fade, no slide.
  humanTyping: { cps: 14, jitterFrames: [0, 2] },      // terminal only, seeded jitter
  deletion: { strike: 8, hold: 6, collapse: 8, strikeThickness: 4 },
  error: { duration: 9, amplitude: 8, cycles: 1.5 },   // one small horizontal shake
  merge: { fill: 10, inkSwapAt: 5, hold: 20 },         // purple fill L→R, AI ink → white at midpoint
  highlight: { duration: 6 },                          // line bg on, linear
  annotation: { draw: 12 },                            // underline/circle stroke draws on
} as const;

export const transitions = {
  cut: { frames: 0, note: 'Default. Cut on a beat. 80% of all transitions.' },
  diffWipe: { frames: 20, edge: 24, color: color.brand, easing: 'merge', note: 'Chapter changes only. Hard-edged husky bar sweeps L→R revealing next scene.' },
  paneSplit: { frames: 12, easing: 'merge', note: 'Full scene slides left to become the left pane of a split / before-after.' },
} as const;

/** On-screen reading time. */
export const reading = {
  wordsPerSecond: 3,  // generous: viewers also listen
  baseFrames: 45,     // orientation time
  minFrames: 60,
  codeBaseFrames: 60,
  framesPerCodeLine: 30, // per HIGHLIGHTED line, not per visible line
  statMinFrames: 75,
} as const;

/* ───────────────────────────── 7. Time helpers (frames) ───────────────────── */

export const sec = (s: number) => Math.round(s * fps);
export const beats = (n: number) => Math.round(n * framesPerBeat);
export const bars = (n: number) => Math.round(n * framesPerBar);
/** Snap any frame to the nearest beat (or subdivision: 2 = eighth notes). */
export const onBeat = (frame: number, subdivision = 1) => {
  const step = framesPerBeat / subdivision;
  return Math.round(frame / step) * step;
};
export const readingFrames = (text: string) => {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(reading.minFrames, reading.baseFrames + Math.ceil((words / reading.wordsPerSecond) * fps));
};
export const codeReadingFrames = (highlightedLines: number) =>
  reading.codeBaseFrames + highlightedLines * reading.framesPerCodeLine;

/** How many chars of an AI string are visible at `frame`. */
export const streamedChars = (frame: number, start: number, length: number, cps = events.aiGenerate.cps) =>
  Math.max(0, Math.min(length, Math.floor(((frame - start) * cps) / fps)));
export const streamEnd = (start: number, length: number, cps = events.aiGenerate.cps) =>
  start + Math.ceil((length / cps) * fps);
/** Solid while streaming; blinks 8 on / 8 off once idle. */
export const cursorVisible = (frame: number, idleSince: number) =>
  frame < idleSince || Math.floor((frame - idleSince) / (events.aiGenerate.cursorBlinkFrames / 2)) % 2 === 0;
/** Error shake x-offset in px. */
export const shakeX = (frame: number, start: number) => {
  const t = frame - start;
  const { duration: d, amplitude: a, cycles: c } = events.error;
  if (t < 0 || t > d) return 0;
  return a * (1 - t / d) * Math.sin((t / d) * c * 2 * Math.PI);
};

/** Deterministic randomness ONLY. Never Math.random(). (Remotion: random(seed) also fine.) */
export const seeded = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* ───────────────────────────── 8. Icons & motifs ──────────────────────────── */

export const icon = {
  set: 'lucide', grid: 24, strokeWidth: 2, linecap: 'square', linejoin: 'miter', cornerRadius: 0,
  sizes: { inline: 36, ui: 48, feature: 96 }, // 2px on 24 grid → 4px at 48
  color: 'currentColor', fill: 'none',
  toolLogos: 'monochrome, single colour (ink or ai), max 64px tall, never in brand purple fill',
} as const;

export const motif = {
  cursor: { char: '█', width: '0.6em', color: color.aiCursor },   // AI is "typing"
  gutter: { width: 96, color: color.inkMuted },                  // line numbers run down the left of every scene
  diffMarkers: { added: '+', removed: '−', ai: '▸', warn: '▲' },
  commitHash: { length: 7, family: 'mono' },                     // chapter IDs: a3f9c21
} as const;

/* ───────────────────────────── 9. Audio ──────────────────────────────────── */

export const audio = {
  loudness: { programLUFS: -16, voiceLUFS: -16, musicDuckDb: [12, 18], musicDuckDefault: 15, sfxLUFS: -26, truePeakDbtp: -1 },
  duck: { attackFrames: 6, releaseFrames: 12 },
  sfx: {
    humanTyping: 'sfx_key-tick_01..06.wav',   // seeded round-robin, ±1 semitone
    aiGenerate: null,                          // AI is silent. The silence is the tell.
    deletion: 'sfx_backspace_01.wav',          // one tick at strike start
    error: 'sfx_error-cue_01.wav',             // low two-note fall (minor 2nd), 150ms, on shake frame 0
    merge: 'sfx_merge-confirm_01.wav',         // soft rising fifth, 180ms, on fill frame 0
    chapter: null,                             // cuts land on the beat; no stinger
  },
  music: 'Minimal, warm, 90 BPM. Muted keys / plucked bass / brushed kit. No risers, no drops, no synth arps.',
} as const;

/* ───────────────────────────── 10. Assets & naming ───────────────────────── */

export const naming = {
  scene: 'ch{NN}_s{NN}_{template}.tsx',      // ch03_s02_split.tsx
  composition: 'Ch{NN}{PascalTitle}',        // Ch03Debugging
  asset: '{type}_{name}_{variant}.{ext}',    // icon_bug_48.svg, sfx_key-tick_03.wav, img_interview-priya_01.png
  types: ['icon', 'logo', 'img', 'sfx', 'mus', 'vo', 'font', 'data'],
  case: 'kebab-case names, lowercase, no spaces',
} as const;

export const render = {
  width: 1920, height: 1080, fps: 30, codec: 'h264', crf: 16, pixelFormat: 'yuv420p',
  fontsEmbedded: true, vectorFirst: true, deterministic: true,
} as const;

export const tokens = {
  palette, color, contrast, font, type, measure, code, syntax, space, radius, border, shadow, z,
  canvas, grid, safe, anchor, anchorPortrait, scenes, fps, bpm, framesPerBeat, framesPerBar,
  easing, duration, stagger, events, transitions, reading, icon, motif, audio, naming, render,
} as const;
export default tokens;
