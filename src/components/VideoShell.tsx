import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Fragment, type ComponentType } from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { DUR } from "../motion";
import { color } from "../theme";
import type { VideoConfig } from "../video";
import { Captions } from "./Captions";
import { Music } from "./Music";
import { Sfx } from "./Sfx";
import { Window } from "./Window";

/**
 * The frame every video shares: editor window, scene crossfades, captions and sound.
 *
 * A crossfade overlaps two scenes, which would shorten the video. So every scene after the
 * first is mounted 12 frames early and its content starts at its `scenes` frame: the fade
 * covers the last 12 frames of the outgoing scene and the total length is unchanged.
 */
export const VideoShell = <Key extends string>({
  video,
  components,
}: {
  video: VideoConfig<Key>;
  components: Record<Key, ComponentType>;
}) => (
  <AbsoluteFill style={{ backgroundColor: color.bg }}>
    <Window video={video}>
      <TransitionSeries>
        {(Object.keys(video.scenes) as Key[]).map((key, i) => {
          const Scene: ComponentType = components[key];
          const lead = i === 0 ? 0 : DUR.transition;
          return (
            <Fragment key={key}>
              {i > 0 ? (
                <TransitionSeries.Transition
                  presentation={fade({ shouldFadeOutExitingScene: true })}
                  timing={linearTiming({ durationInFrames: DUR.transition })}
                />
              ) : null}
              <TransitionSeries.Sequence
                name={key}
                durationInFrames={video.scenes[key].duration + lead}
              >
                <Sequence from={lead} name={`${key} content`}>
                  <Scene />
                </Sequence>
              </TransitionSeries.Sequence>
            </Fragment>
          );
        })}
      </TransitionSeries>
    </Window>
    <Captions video={video} />
    <Sfx video={video} />
    <Music video={video} />
  </AbsoluteFill>
);
