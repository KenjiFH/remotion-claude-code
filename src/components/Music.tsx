import { Audio } from "@remotion/media";
import { interpolate, staticFile } from "remotion";
import { DUR } from "../motion";
import { totalFrames, type VideoConfig } from "../video";

/** The video's track, fading out with the window. */
export const Music = ({ video }: { video: VideoConfig }) => {
  if (!video.music) {
    return null;
  }
  const { src, level } = video.music;
  const total = totalFrames(video);

  return (
    <Audio
      name="Music"
      src={staticFile(src)}
      durationInFrames={total}
      volume={(frame) =>
        interpolate(frame, [total - DUR.transition, total - 1], [level, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
  );
};
