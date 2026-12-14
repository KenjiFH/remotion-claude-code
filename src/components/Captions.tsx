import { serializeSrt } from "@remotion/captions";
import { Artifact, Sequence, useCurrentFrame } from "remotion";
import { FPS } from "../motion";
import { LAYOUT, TYPE, color } from "../theme";
import type { VideoConfig } from "../video";

const toMs = (frame: number) => Math.round((frame / FPS) * 1000);

/** Writes the same captions as a sidecar .srt next to the rendered video. */
const SrtFile = ({ video }: { video: VideoConfig }) =>
  useCurrentFrame() === 0 ? (
    <Artifact
      filename="captions.srt"
      content={serializeSrt({
        lines: video.narration.map(({ scene, at, until, text }) => [
          {
            text,
            startMs: toMs(video.scenes[scene].from + at),
            endMs: toMs(video.scenes[scene].from + until),
            timestampMs: null,
            confidence: null,
          },
        ]),
      })}
    />
  ) : null;

/** Burned-in captions centered at the bottom of the frame, like YouTube captions. They cut in and out, with no fades. */
export const Captions = ({ video }: { video: VideoConfig }) => (
  <>
    <SrtFile video={video} />
    {video.narration.map(({ scene, at, until, text }) => (
      <Sequence
        key={`${scene}-${at}`}
        name={`Caption: ${text}`}
        layout="none"
        from={video.scenes[scene].from + at}
        durationInFrames={until - at}
      >
        <div
          style={{
            ...TYPE.caption,
            position: "absolute",
            left: 0,
            right: 0,
            bottom: LAYOUT.captions.bottom,
            width: LAYOUT.captions.width,
            margin: "0 auto",
            textAlign: "center",
            color: color.ink,
            textWrap: "balance",
          }}
        >
          {text}
        </div>
      </Sequence>
    ))}
  </>
);
