import type { CSSProperties } from "react";
import {
  Interactive,
  useCurrentFrame,
  type InteractivitySchema,
} from "remotion";
import { lowerThird } from "../motion";
import { LAYOUT, TYPE, border, color, space } from "../theme";

type Props = {
  readonly start: number;
  readonly exitStart: number;
  readonly person: string;
  readonly role: string;
  readonly quote: string;
  readonly style?: CSSProperties;
};

/** The lower-third: a PR review comment from a named person. Always in the same place. */
const PRCommentInner = ({
  start,
  exitStart,
  person,
  role,
  quote,
  style,
}: Props) => {
  const frame = useCurrentFrame();
  const box = lowerThird(frame, start, exitStart);
  const byline = lowerThird(frame, start + 4, exitStart);

  return (
    <div
      style={{
        position: "absolute",
        left: LAYOUT.content.padX,
        bottom: LAYOUT.content.padY,
        width: 1400,
        display: "flex",
        backgroundColor: color.surface,
        outline: `${border.hairline}px solid ${color.border}`,
        ...style,
        opacity: box.opacity,
        translate: `${box.translateX}px ${box.translateY}px`,
      }}
    >
      <div
        style={{ width: space[2], backgroundColor: color.brand, flex: "none" }}
      />
      <div
        style={{
          display: "flex",
          gap: space[3],
          padding: `${space[2]}px ${space[3]}px`,
        }}
      >
        <div
          style={{
            ...TYPE.code,
            width: space[8],
            height: space[8],
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: color.surfaceBrand,
            color: color.humanStrong,
            fontWeight: 700,
            flex: "none",
          }}
        >
          {person[0]}
        </div>
        <div>
          <div
            style={{
              ...TYPE.quote,
              color: color.humanStrong,
              textWrap: "pretty",
            }}
          >
            “{quote}”
          </div>
          <div
            style={{
              ...TYPE.label,
              color: color.inkMuted,
              marginTop: space[1],
              opacity: byline.opacity,
            }}
          >
            <span style={{ color: color.human, fontWeight: 700 }}>
              {person}
            </span>
            {" · "}
            {role}
          </div>
        </div>
      </div>
    </div>
  );
};

const frameField = (description: string) =>
  ({
    type: "number",
    default: 0,
    min: 0,
    hiddenFromList: false,
    step: 1,
    description,
    keyframable: false,
  }) as const;

export const PRComment = Interactive.create({
  Component: PRCommentInner,
  layout: "none",
  schema: {
    start: frameField("Enter frame"),
    exitStart: frameField("Exit frame"),
    person: { type: "string", default: "", description: "Name" },
    role: { type: "string", default: "", description: "Role" },
    quote: { type: "string", default: "", description: "Quote" },
  } as const satisfies InteractivitySchema,
});
