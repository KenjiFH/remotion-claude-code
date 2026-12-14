import { FPS } from "./motion";

export type Scene = { from: number; duration: number };
export type Command = { text: string; start: number };
export type Cue = "key" | "backspace" | "error" | "merge";

/** What the persistent editor window shows during one scene. */
export type FrameState = {
  /** Index into `tabs`, or null when no tab is active. */
  tab: number | null;
  /** Git branch shown in the prompt. */
  branch: string | null;
  /** Typed on the persistent prompt line. */
  command?: Command;
  /** Scene frame from which the prompt stops waiting (another prompt has the cursor). */
  idleUntil?: number;
  hidePrompt?: boolean;
};

/**
 * Everything that differs between videos, apart from the scene components.
 * All frames except `scenes` and `stepsAt` are relative to their scene.
 */
export type VideoConfig<Key extends string = string> = {
  /** In playing order. Build it with `timeline()`. */
  scenes: Record<Key, Scene>;
  /** Name in the window's title bar. */
  title: string;
  tabs: readonly string[];
  /** Status bar chips. Each is active during its scene and checked afterwards. */
  steps: readonly { label: string; scene: Key }[];
  /** Video frame on which the first chip enters. */
  stepsAt: number;
  frames: Record<Key, FrameState>;
  /** Every typed line, wherever it is drawn. Adds the key ticks. */
  commands: Partial<Record<Key, Command>>;
  /** Burned-in captions and the .srt file. */
  narration: readonly { scene: Key; at: number; until: number; text: string }[];
  /** Single sound cues. Agent work gets none: in this system, AI is silent. */
  cues: readonly { scene: Key; at: number; cue: Cue }[];
  /** `src` is a path inside public/. */
  music: { src: string; level: number } | null;
};

/** Lays scenes end to end from their lengths in seconds, so there are no gaps or overlaps. */
export const timeline = <Key extends string>(
  seconds: Record<Key, number>,
): Record<Key, Scene> => {
  let from = 0;
  const scenes = {} as Record<Key, Scene>;
  for (const key of Object.keys(seconds) as Key[]) {
    const duration = Math.round(seconds[key] * FPS);
    scenes[key] = { from, duration };
    from += duration;
  }
  return scenes;
};

export const totalFrames = ({ scenes }: Pick<VideoConfig, "scenes">) =>
  Object.values(scenes).reduce((sum, { duration }) => sum + duration, 0);
