import type { CSSProperties, ReactNode } from "react";
import {
  Interactive,
  useCurrentFrame,
  type InteractivitySchema,
} from "remotion";
import { DUR, enter } from "../motion";
import { TYPE, color } from "../theme";

type Props = {
  /** Frame the element starts to enter, relative to its scene. */
  readonly start: number;
  readonly duration?: number;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
};

/** Default enter (fade + rise) around any content. Output lines appear whole, never typed. */
const LineInner = ({ start, duration = DUR.base, style, children }: Props) => {
  const e = enter(useCurrentFrame(), start, duration);
  return (
    <div
      style={{
        ...TYPE.code,
        color: color.human,
        ...style,
        opacity: e.opacity,
        translate: `0px ${e.translateY}px`,
      }}
    >
      {children}
    </div>
  );
};

/** `start` is editable on the timeline in Studio. */
export const Line = Interactive.create({
  Component: LineInner,
  layout: "none",
  schema: {
    start: {
      type: "number",
      default: 0,
      min: 0,
      hiddenFromList: false,
      step: 1,
      description: "Enter frame",
      keyframable: false,
    },
    ...Interactive.childrenSchema,
  } as const satisfies InteractivitySchema,
});
