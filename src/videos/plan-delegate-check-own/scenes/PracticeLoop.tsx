import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { COMMANDS } from "../config";
import { Body } from "../../../components/Body";
import { Line } from "../../../components/Line";
import { PromptPrefix, Typed, promptStyle } from "../../../components/Prompt";
import { DUR, progress } from "../../../motion";
import { LAYOUT, TYPE, color, space } from "../../../theme";

const COMMIT = COMMANDS.practiceLoop.start;

const Box = ({ tickAt }: { tickAt: number }) => {
  const t = progress(useCurrentFrame(), tickAt, DUR.fast);
  return (
    <span style={{ color: color.inkMuted }}>
      {"- ["}
      <span style={{ color: color.added, fontWeight: 700, opacity: t }}>x</span>
      {"] "}
    </span>
  );
};

const Item = ({
  tickAt,
  children,
}: {
  tickAt: number;
  children: ReactNode;
}) => (
  <>
    <Box tickAt={tickAt} />
    {children}
  </>
);

const item = { ...TYPE.codeL, marginTop: space[2] } as const;

export const PracticeLoop = () => {
  const frame = useCurrentFrame();
  return (
    <Body style={{ top: LAYOUT.content.padY }}>
      <Line
        name="Headline"
        start={0}
        style={{ ...TYPE.headline, color: color.humanStrong }}
      >
        ## Practice the loop
      </Line>
      <Line name="Item 1" start={55} style={item}>
        <Item tickAt={135}>
          Build small projects you can explain end to end.
        </Item>
      </Line>
      <Line name="Item 2" start={140} style={item}>
        <Item tickAt={195}>
          Try AI on tasks you know, then measure the gap.
        </Item>
      </Line>
      <Line name="Item 3" start={200} style={item}>
        <Item tickAt={238}>Stay flexible.</Item>
      </Line>
      <div
        style={{
          ...promptStyle,
          marginTop: space[6],
          opacity: frame >= COMMIT ? 1 : 0,
        }}
      >
        <PromptPrefix branch="main" />
        <Typed frame={frame} start={COMMIT} text={COMMANDS.practiceLoop.text} />
      </div>
      <Line name="Commit output" start={272} style={{ color: color.inkMuted }}>
        [main 4f2a1c9] practice the loop
      </Line>
      <Line
        name="End card"
        start={280}
        style={{ ...TYPE.codeL, marginTop: space[6] }}
      >
        # Based on interviews with working engineers.
      </Line>
    </Body>
  );
};
