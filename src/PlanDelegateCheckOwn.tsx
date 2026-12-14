import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Fragment, type ComponentType } from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Captions } from "./components/Captions";
import { Music } from "./components/Music";
import { Sfx } from "./components/Sfx";
import { Window } from "./components/Window";
import { DUR, SCENES } from "./motion";
import { Check } from "./scenes/Check";
import { Delegate } from "./scenes/Delegate";
import { Disagree } from "./scenes/Disagree";
import { Own } from "./scenes/Own";
import { Plan } from "./scenes/Plan";
import { Practice } from "./scenes/Practice";
import { PracticeLoop } from "./scenes/PracticeLoop";
import { Students } from "./scenes/Students";
import { Title } from "./scenes/Title";
import { color } from "./theme";

const COMPONENTS: Record<keyof typeof SCENES, ComponentType> = {
  title: Title,
  practice: Practice,
  plan: Plan,
  delegate: Delegate,
  check: Check,
  own: Own,
  students: Students,
  disagree: Disagree,
  practiceLoop: PracticeLoop,
};
const ORDER = Object.keys(SCENES) as (keyof typeof SCENES)[];

/**
 * A crossfade overlaps two scenes, which would shorten the video. So every scene after the
 * first is mounted 12 frames early and its content starts at its `SCENES` frame: the fade
 * covers the last 12 frames of the outgoing scene and the total stays 2700.
 */
export const PlanDelegateCheckOwn = () => (
  <AbsoluteFill style={{ backgroundColor: color.bg }}>
    <Window>
      <TransitionSeries>
        {ORDER.map((key, i) => {
          const Scene = COMPONENTS[key];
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
                durationInFrames={SCENES[key].duration + lead}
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
    <Captions />
    <Sfx />
    <Music />
  </AbsoluteFill>
);
