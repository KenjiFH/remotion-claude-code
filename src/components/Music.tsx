import { Audio } from "@remotion/media";
import { interpolate, staticFile } from "remotion";
import { DUR, TOTAL_FRAMES } from "../motion";

/**
 * The track measures -16 LUFS. 0.32 puts it near -26, level with the sound effects.
 * Once a voiceover is in, use 0.18 (about -31): the design system's 15 dB under the voice.
 */
const LEVEL = 0.32;

/** "Fifth Avenue Stroll", from Apple's iMovie library. It ends on its own at about 88 s. */
export const Music = () => (
  <Audio
    name="Music"
    src={staticFile("music/mus_fifth-avenue-stroll_01.wav")}
    durationInFrames={TOTAL_FRAMES}
    volume={(frame) =>
      interpolate(
        frame,
        [TOTAL_FRAMES - DUR.transition, TOTAL_FRAMES - 1],
        [LEVEL, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      )
    }
  />
);
