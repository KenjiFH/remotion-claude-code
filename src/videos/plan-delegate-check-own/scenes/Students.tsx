import type { ReactNode } from "react";
import { Body } from "../../../components/Body";
import { Line } from "../../../components/Line";
import { PRComment } from "../../../components/PRComment";
import { TYPE, color, space } from "../../../theme";

const Sign = ({ kind, children }: { kind: "+" | "-"; children: ReactNode }) => (
  <>
    <span
      style={{
        display: "inline-block",
        width: space[6],
        paddingLeft: space[2],
        fontWeight: 700,
        color: kind === "+" ? color.added : color.removed,
      }}
    >
      {kind === "+" ? "+" : "−"}
    </span>
    {children}
  </>
);

const removed = { ...TYPE.codeL, backgroundColor: color.removedWash } as const;
const added = {
  ...TYPE.codeL,
  backgroundColor: color.addedWash,
  color: color.humanStrong,
} as const;

export const Students = () => (
  <>
    <Body>
      <Line
        name="Headline"
        start={0}
        style={{ ...TYPE.headline, color: color.humanStrong }}
      >
        # What matters for students
      </Line>
      <div style={{ marginTop: space[2] }}>
        <Line name="Less typing speed" start={40} style={removed}>
          <Sign kind="-">typing speed</Sign>
        </Line>
        <Line name="Less memorizing" start={46} style={removed}>
          <Sign kind="-">memorizing syntax</Sign>
        </Line>
        <Line name="More fundamentals" start={105} style={added}>
          <Sign kind="+">
            fundamentals
            <Line
              name="Inline note"
              start={156}
              style={{
                display: "inline-block",
                marginLeft: space[6],
                color: color.inkMuted,
                lineHeight: 1,
              }}
            >
              {"// how you catch AI's mistakes"}
            </Line>
          </Sign>
        </Line>
        <Line name="More planning" start={111} style={added}>
          <Sign kind="+">planning and checking</Sign>
        </Line>
      </div>
      <Line
        name="Footer"
        start={120}
        style={{ ...TYPE.code, color: color.inkMuted, marginTop: space[2] }}
      >
        # Some interviewees report fewer entry-level openings.
      </Line>
    </Body>
    <PRComment
      name="Quote David"
      start={132}
      exitStart={222}
      person="David"
      role="SDE II at Amazon"
      quote="You still need to know your foundational principles, because that is the only thing preventing you from causing catastrophes."
    />
  </>
);
