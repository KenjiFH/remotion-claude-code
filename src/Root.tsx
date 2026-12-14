import { Composition } from "remotion";
import { FPS, HEIGHT, WIDTH } from "./motion";
import { totalFrames } from "./video";
import { PlanDelegateCheckOwn } from "./videos/plan-delegate-check-own";
import { VIDEO as planDelegateCheckOwn } from "./videos/plan-delegate-check-own/config";

export const RemotionRoot = () => (
  <Composition
    id="PlanDelegateCheckOwn"
    component={PlanDelegateCheckOwn}
    durationInFrames={totalFrames(planDelegateCheckOwn)}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
