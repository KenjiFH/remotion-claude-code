// Synthesizes the design system's sound cues into public/sfx. Run: node scripts/make-sfx.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const RATE = 48000;
// Puts the finished mix at the design system's SFX loudness, about -26 LUFS.
const LEVEL_DB = 5;
const OUT = new URL("../public/sfx/", import.meta.url);
mkdirSync(OUT, { recursive: true });

const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const render = (seconds, fn) => {
  const n = Math.round(seconds * RATE);
  const fade = Math.round(0.004 * RATE);
  return Float64Array.from(
    { length: n },
    (_, i) => fn(i / RATE) * Math.min(1, (n - 1 - i) / fade),
  );
};

const save = (name, samples, peakDb) => {
  const peak = samples.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  const gain = 10 ** ((peakDb + LEVEL_DB) / 20) / peak;
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((v, i) =>
    data.writeInt16LE(Math.round(v * gain * 32767), i * 2),
  );
  const head = Buffer.alloc(44);
  head.write("RIFF", 0);
  head.writeUInt32LE(36 + data.length, 4);
  head.write("WAVEfmt ", 8);
  head.writeUInt32LE(16, 16);
  head.writeUInt16LE(1, 20);
  head.writeUInt16LE(1, 22);
  head.writeUInt32LE(RATE, 24);
  head.writeUInt32LE(RATE * 2, 28);
  head.writeUInt16LE(2, 32);
  head.writeUInt16LE(16, 34);
  head.write("data", 36);
  head.writeUInt32LE(data.length, 40);
  writeFileSync(new URL(name, OUT), Buffer.concat([head, data]));
};

/** Soft key: a short filtered click over a low body. */
const key = (seed, pitch, length) => {
  const random = rng(seed);
  let low = 0;
  let lower = 0;
  return render(length, (t) => {
    low += 0.35 * (random() * 2 - 1 - low);
    lower += 0.06 * (low - lower);
    const click = (low - lower) * Math.exp(-t / 0.005);
    const body =
      Math.sin(2 * Math.PI * pitch * t) * Math.exp(-t / 0.012) * 0.35;
    return (click + body) * Math.min(1, t / 0.0008);
  });
};

/** Muted-key tone: a few soft harmonics, quick attack, gentle decay. */
const note = (t, start, hz, decay) => {
  const u = t - start;
  if (u < 0) return 0;
  const tone =
    Math.sin(2 * Math.PI * hz * u) +
    0.3 * Math.sin(4 * Math.PI * hz * u) +
    0.12 * Math.sin(6 * Math.PI * hz * u);
  return tone * Math.min(1, u / 0.006) * Math.exp(-u / decay);
};

// Six ticks within about a semitone of each other.
[-1, -0.6, -0.2, 0.2, 0.6, 1].forEach((semitones, i) => {
  save(
    `sfx_key-tick_0${i + 1}.wav`,
    key(11 + i, 320 * 2 ** (semitones / 12), 0.06),
    -17,
  );
});
save("sfx_backspace_01.wav", key(41, 190, 0.09), -14);
// Low two-note fall, a minor second.
save(
  "sfx_error-cue_01.wav",
  render(0.3, (t) => note(t, 0, 233.08, 0.06) + note(t, 0.09, 220, 0.09)),
  -15,
);
// Soft rising fifth.
save(
  "sfx_merge-confirm_01.wav",
  render(0.4, (t) => note(t, 0, 440, 0.08) + note(t, 0.09, 659.26, 0.12)),
  -15,
);
