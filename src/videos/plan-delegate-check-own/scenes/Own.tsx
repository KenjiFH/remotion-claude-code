import { interpolate, useCurrentFrame } from "remotion";
import { COMMANDS } from "../config";
import { Body } from "../../../components/Body";
import { Line } from "../../../components/Line";
import { CheckMark } from "../../../components/Marks";
import { PRComment } from "../../../components/PRComment";
import { Typed } from "../../../components/Prompt";
import { DUR, EASE, progress } from "../../../motion";
import { TYPE, border, color, radius, space } from "../../../theme";

const PRESS = 110;
const QUESTION = COMMANDS.own.start;

/** Shows `before`, then `after` on a husky fill that sweeps in: reviewed, so owned. */
const Merged = ({
  before,
  after,
  at,
  duration,
  pad,
}: {
  before: string;
  after: string;
  at: number;
  duration: number;
  pad: number;
}) => {
  const t = progress(useCurrentFrame(), at, duration);
  return (
    <div style={{ position: "relative", padding: `0 ${pad}px` }}>
      <span style={{ opacity: t < 0.5 ? 1 : 0 }}>{before}</span>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: color.surfaceBrand,
          clipPath: `inset(0 ${(1 - t) * 100}% 0 0)`,
        }}
      />
      <span
        style={{
          position: "absolute",
          left: pad,
          color: color.humanStrong,
          opacity: t < 0.5 ? 0 : 1,
        }}
      >
        {after}
      </span>
    </div>
  );
};

const MergeButton = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(
    frame,
    [PRESS, PRESS + DUR.fast / 2, PRESS + DUR.fast],
    [1, 0.97, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE.move },
  );
  return (
    <div
      style={{
        ...TYPE.code,
        display: "inline-block",
        border: `${border.strong}px solid ${frame < PRESS ? color.humanStrong : color.borderStrong}`,
        color: color.humanStrong,
        fontWeight: 700,
        lineHeight: "64px",
        scale: String(scale),
      }}
    >
      <Merged
        before="Approve and merge"
        after="Merged by you"
        at={PRESS}
        duration={DUR.fast}
        pad={space[4]}
      />
    </div>
  );
};

export const Own = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Body>
        <Line name="PR header" start={15} style={TYPE.headline}>
          <div style={{ display: "flex", alignItems: "center", gap: space[4] }}>
            <div style={{ color: color.ai, marginLeft: -space[1] }}>
              <Merged
                before="feat: add date filter"
                after="feat: add date filter"
                at={PRESS + DUR.fast}
                duration={DUR.base}
                pad={space[1]}
              />
            </div>
            <span style={{ color: color.inkMuted, fontWeight: 400 }}>#42</span>
            <span
              style={{
                ...TYPE.label,
                padding: `${space[1]}px ${space[2]}px`,
                border: `${border.hairline}px solid ${color.inkMuted}`,
                borderRadius: radius.chip,
                color: color.human,
              }}
            >
              {frame < PRESS + DUR.fast ? "Open  " : "Merged"}
            </span>
          </div>
        </Line>
        <Line name="Reviewer" start={40} style={{ marginTop: space[2] }}>
          <span style={{ color: color.inkMuted }}>Reviewer: </span>you
        </Line>
        <Line name="Checks passed" start={44}>
          <div style={{ display: "flex", alignItems: "center", gap: space[2] }}>
            <CheckMark />3 checks passed
          </div>
        </Line>
        <Line name="Sign-off" start={60} style={{ color: color.humanStrong }}>
          <span style={{ color: color.inkMuted }}>Signed-off-by: </span>
          {"you <you@dev>"}
        </Line>
        <Line name="Merge button" start={85} style={{ marginTop: space[2] }}>
          <MergeButton />
        </Line>
        <div style={{ ...TYPE.code, color: color.human, marginTop: space[2] }}>
          <span style={{ opacity: frame >= QUESTION ? 1 : 0 }}>
            <span style={{ color: color.inkMuted }}>? </span>
            <Typed
              frame={frame}
              start={QUESTION}
              text={COMMANDS.own.text}
              suffix=" [y/n] "
              waits
            />
          </span>
        </div>
      </Body>
      <PRComment
        name="Quote Chang"
        start={165}
        exitStart={282}
        person="Jason Chang"
        role="L6 SDE at AWS"
        quote="You own the results, and you need to be able to rebuild it without it."
      />
    </>
  );
};
