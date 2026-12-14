import { Composition } from "remotion";
import { PlanDelegateCheckOwn } from "./PlanDelegateCheckOwn";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./motion";

export const RemotionRoot = () => (
  <Composition
    id="PlanDelegateCheckOwn"
    component={PlanDelegateCheckOwn}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
