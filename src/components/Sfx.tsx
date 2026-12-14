import { Audio } from "@remotion/media";
import { Track, random, staticFile } from "remotion";
import { typedChars } from "../motion";
import type { Cue, VideoConfig } from "../video";

/** One key tick every second frame of typing, skipping spaces. */
const typingTicks = ({ commands, scenes }: VideoConfig) =>
  Object.entries(commands).flatMap(([scene, command]) => {
    if (!command) {
      return [];
    }
    const { text, start } = command;
    const ticks: number[] = [];
    for (let frame = start + 1; ; frame += 2) {
      const shown = typedChars(frame, start, text);
      if (text[shown - 1] !== " ") {
        ticks.push(scenes[scene].from + frame);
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

const CUES: Record<Cue, { file: string; frames: number }> = {
  key: { file: "", frames: 2 },
  backspace: { file: "sfx/sfx_backspace_01.wav", frames: 3 },
  error: { file: "sfx/sfx_error-cue_01.wav", frames: 9 },
  merge: { file: "sfx/sfx_merge-confirm_01.wav", frames: 12 },
};

export const Sfx = ({ video }: { video: VideoConfig }) => (
  <>
    <Track name="SFX typing">
      {typingTicks(video).map((frame) => (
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
      {video.cues.map(({ scene, at, cue }) => {
        const frame = video.scenes[scene].from + at;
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
