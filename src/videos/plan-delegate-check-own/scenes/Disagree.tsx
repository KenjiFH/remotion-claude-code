import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { Body } from "../../../components/Body";
import { Line } from "../../../components/Line";
import { progress } from "../../../motion";
import { TYPE, color, space } from "../../../theme";

const Marker = ({ sign, who }: { sign: string; who?: string }) => (
  <span style={{ color: color.inkMuted }}>
    {sign}
    {who ? (
      <span style={{ color: color.humanStrong, fontWeight: 700 }}> {who}</span>
    ) : null}
  </span>
);

const Side = ({ x, children }: { x: number; children: ReactNode }) => (
  <div style={{ position: "absolute", left: x, top: 96 }}>{children}</div>
);

const topic = {
  ...TYPE.headline,
  color: color.humanStrong,
  marginBottom: space[2],
} as const;
const quote = { color: color.humanStrong, margin: `${space[1]}px 0` } as const;

export const Disagree = () => {
  const frame = useCurrentFrame();
  return (
    <Body>
      <Line name="Conflict" start={25} style={{ color: color.removed }}>
        CONFLICT (content): merge conflict in views.md
      </Line>
      {/* Review dims instead of leaving, so its second quote can still be read. */}
      <div style={{ opacity: 1 - 0.5 * progress(frame, 125) }}>
        <Side x={0}>
          <Line name="Review" start={45} style={topic}>
            ## Review
          </Line>
          <Line name="Review side one" start={50}>
            <Marker sign="<<<<<<<" who="Johnston" />
          </Line>
          <Line name="Quote less review" start={58} style={quote}>
            {'"there\'s actually less peer review..."'}
          </Line>
          <Line name="Review divider" start={90}>
            <Marker sign="=======" />
          </Line>
          <Line name="Quote more review" start={98} style={quote}>
            {'"review load has gone up."'}
          </Line>
          <Line name="Review side two" start={104}>
            <Marker sign=">>>>>>>" who="Chang" />
          </Line>
        </Side>
      </div>
      <Side x={816}>
        <Line name="Jobs" start={130} style={topic}>
          ## Jobs
        </Line>
        <Line name="Jobs side one" start={132}>
          <Marker sign="<<<<<<<" who="SWE at RTX" />
        </Line>
        <Line name="Quote takes jobs" start={140} style={quote}>
          {'"it\'s going to take your job regardless."'}
        </Line>
        <Line name="Jobs divider" start={195}>
          <Marker sign="=======" />
        </Line>
        <Line name="Quote job shifts" start={203} style={quote}>
          {'"The job shifts, but it doesn\'t evaporate."'}
        </Line>
        <Line name="Jobs side two" start={209}>
          <Marker sign=">>>>>>>" who="Chang" />
        </Line>
      </Side>
      <Line
        name="Merge failed"
        start={218}
        style={{
          ...TYPE.codeL,
          position: "absolute",
          left: 0,
          top: 480,
          color: color.human,
        }}
      >
        Automatic merge failed; the engineers disagree.
      </Line>
    </Body>
  );
};
