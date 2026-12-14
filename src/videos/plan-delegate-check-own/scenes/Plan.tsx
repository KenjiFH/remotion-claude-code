import { Body, Numbered } from "../../../components/Body";
import { Line } from "../../../components/Line";
import { PRComment } from "../../../components/PRComment";
import { TYPE, color } from "../../../theme";

const heading = { color: color.humanStrong, fontWeight: 700 } as const;

export const Plan = () => (
  <>
    <Body>
      <Line
        name="File title"
        start={15}
        style={{ ...TYPE.headline, color: color.humanStrong }}
      >
        <Numbered n={1}># PLAN.md</Numbered>
      </Line>
      <div style={{ marginTop: 8 }}>
        <Line name="Problem" start={40} style={heading}>
          <Numbered n={2}>## Problem</Numbered>
        </Line>
        <Line name="Problem text" start={44}>
          <Numbered n={3}>One sentence. No ambiguity.</Numbered>
        </Line>
      </div>
      <div style={{ marginTop: 12 }}>
        <Line name="Requirements" start={85} style={heading}>
          <Numbered n={4}>## Requirements</Numbered>
        </Line>
        <Line name="Requirements item" start={89}>
          <Numbered n={5}>- [ ] criteria the output must meet</Numbered>
        </Line>
      </div>
      <div style={{ marginTop: 12 }}>
        <Line name="Scope" start={112} style={heading}>
          <Numbered n={6}>## Scope</Numbered>
        </Line>
        <Line name="Scope item" start={116}>
          <Numbered n={7}>- [ ] what this task will not touch</Numbered>
        </Line>
      </div>
    </Body>
    <PRComment
      name="Quote David"
      start={132}
      exitStart={222}
      person="David"
      role="SDE II at Amazon"
      quote="you just have to solve the problem really crisp, so that AI can understand it."
    />
  </>
);
