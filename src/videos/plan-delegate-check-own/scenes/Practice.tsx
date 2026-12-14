import { useCurrentFrame } from "remotion";
import { Body, Numbered } from "../../../components/Body";
import { Line } from "../../../components/Line";
import { PRComment } from "../../../components/PRComment";
import { progress } from "../../../motion";
import { TYPE, border, color } from "../../../theme";

const Comment = ({ children }: { children: string }) => (
  <span style={{ color: color.inkMuted }}>{children}</span>
);

const Dot = () => (
  <div
    style={{
      width: 24,
      height: 24,
      borderRadius: "50%",
      backgroundColor: color.humanStrong,
    }}
  />
);

/** Two ends only: the interviews give a range, not a measurement. */
const Range = () => (
  <div style={{ position: "relative", height: 152, marginTop: 24 }}>
    <Line
      name="Range track"
      start={150}
      style={{
        ...TYPE.label,
        position: "absolute",
        inset: 0,
        color: color.inkMuted,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>suggestions</span>
        <span>almost no code by hand</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 58,
          height: border.strong,
          backgroundColor: color.inkMuted,
        }}
      />
      {(["left", "right"] as const).map((side) => (
        <div
          key={side}
          style={{
            position: "absolute",
            [side]: 0,
            top: 44,
            width: border.strong,
            height: 32,
            backgroundColor: color.inkMuted,
          }}
        />
      ))}
    </Line>
    <Line
      name="Marker David"
      start={185}
      style={{
        position: "absolute",
        right: 0,
        top: 48,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 12,
        color: color.humanStrong,
      }}
    >
      <Dot />
      <span style={TYPE.label}>David</span>
    </Line>
    <Line
      name="Marker Chang"
      start={225}
      style={{
        position: "absolute",
        left: 0,
        top: 48,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        color: color.humanStrong,
      }}
    >
      <Dot />
      <span style={TYPE.label}>
        Chang <Comment>mostly suggestions, summaries, little scripts</Comment>
      </span>
    </Line>
  </div>
);

export const Practice = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Body>
        <Line
          name="Headline"
          start={0}
          style={{ ...TYPE.headline, color: color.humanStrong }}
        >
          {
            "// Engineers now direct AI to write much\n   of the code, then check it."
          }
        </Line>
        <div style={{ marginTop: 16, opacity: 1 - 0.5 * progress(frame, 145) }}>
          <Line name="AI owns src" start={30}>
            <Numbered n={1}>
              {"src/**    "}
              <span style={{ color: color.ai }}>@ai </span>
              <Comment>{"    # writes the code"}</Comment>
            </Numbered>
          </Line>
          <Line name="You own the rest" start={80}>
            <Numbered n={2}>
              {"*         "}
              <span style={{ color: color.humanStrong, fontWeight: 700 }}>
                @you
              </span>
              <Comment>{"    # plans, checks, decides"}</Comment>
            </Numbered>
          </Line>
        </div>
        <Range />
      </Body>
      <PRComment
        name="Quote David"
        start={165}
        exitStart={282}
        person="David"
        role="SDE II at Amazon"
        quote="I almost write no code by hand anymore."
      />
    </>
  );
};
