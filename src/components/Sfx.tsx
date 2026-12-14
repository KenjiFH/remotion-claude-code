import { Audio } from "@remotion/media";
import { Track, random, staticFile } from "remotion";
import { COMMANDS } from "../commands";
import { SCENES, typedChars } from "../motion";

type SceneKey = keyof typeof SCENES;

/** One key tick every second frame of typing, skipping spaces. */
const typingTicks = (
  Object.keys(COMMANDS) as (keyof typeof COMMANDS)[]
).flatMap((scene) => {
  const { text, start } = COMMANDS[scene];
  const ticks: number[] = [];
  for (let frame = start + 1; ; frame += 2) {
    const shown = typedChars(frame, start, text);
    if (text[shown - 1] !== " ") {
      ticks.push(SCENES[scene].from + frame);
    }
    if (shown >= text.length) {
      return ticks;
    }
  }
});

const keySrc = (frame: number) =>
  staticFile(
    `sfx/sfx_key-tick_0${1 + Math.floor(random(`key-${frame}`) * 6)}.wav`,
  );

const CUES = {
  key: { file: "", frames: 2 },
  backspace: { file: "sfx/sfx_backspace_01.wav", frames: 3 },
  error: { file: "sfx/sfx_error-cue_01.wav", frames: 9 },
  merge: { file: "sfx/sfx_merge-confirm_01.wav", frames: 12 },
} as const;

/** Single cues, at scene frames. Agent work has no entry here: in this system, AI is silent. */
const EVENTS: { scene: SceneKey; at: number; cue: keyof typeof CUES }[] = [
  // Tab switches
  { scene: "plan", at: 0, cue: "key" },
  { scene: "delegate", at: 0, cue: "key" },
  { scene: "check", at: 0, cue: "key" },
  // CI rows pass, then the benchmark fails
  { scene: "check", at: 55, cue: "key" },
  { scene: "check", at: 61, cue: "key" },
  { scene: "check", at: 67, cue: "key" },
  { scene: "check", at: 135, cue: "error" },
  // Button press, then the merge fill
  { scene: "own", at: 0, cue: "key" },
  { scene: "own", at: 110, cue: "key" },
  { scene: "own", at: 116, cue: "merge" },
  // Removed lines
  { scene: "students", at: 40, cue: "backspace" },
  { scene: "students", at: 46, cue: "backspace" },
  { scene: "disagree", at: 25, cue: "error" },
  // Checklist ticks, then the push lands
  { scene: "practiceLoop", at: 0, cue: "key" },
  { scene: "practiceLoop", at: 135, cue: "key" },
  { scene: "practiceLoop", at: 195, cue: "key" },
  { scene: "practiceLoop", at: 238, cue: "key" },
  { scene: "practiceLoop", at: 272, cue: "merge" },
];

export const Sfx = () => (
  <>
    <Track name="SFX typing">
      {typingTicks.map((frame) => (
        <Audio
          key={frame}
          name="Key tick"
          src={keySrc(frame)}
          from={frame}
          durationInFrames={2}
        />
      ))}
    </Track>
    <Track name="SFX cues">
      {EVENTS.map(({ scene, at, cue }) => {
        const frame = SCENES[scene].from + at;
        return (
          <Audio
            key={frame}
            name={`${cue} cue`}
            src={cue === "key" ? keySrc(frame) : staticFile(CUES[cue].file)}
            from={frame}
            durationInFrames={CUES[cue].frames}
          />
        );
      })}
    </Track>
  </>
);
