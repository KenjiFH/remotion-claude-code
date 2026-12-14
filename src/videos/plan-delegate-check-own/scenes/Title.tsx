import { Body, Numbered } from "../../../components/Body";
import { Line } from "../../../components/Line";
import { TYPE, color } from "../../../theme";

export const Title = () => (
  <Body>
    <Line
      name="Title"
      start={21}
      style={{ ...TYPE.headline, color: color.humanStrong }}
    >
      <Numbered n={1}># Plan, Delegate, Check, Own</Numbered>
    </Line>
    <Line name="Subtitle" start={27} style={{ ...TYPE.codeL, marginTop: 24 }}>
      <Numbered n={2}>How software engineers work with AI</Numbered>
    </Line>
    <Line
      name="Audience"
      start={33}
      style={{ ...TYPE.codeL, color: color.inkMuted }}
    >
      <Numbered n={3}># for CS students about to enter the field</Numbered>
    </Line>
  </Body>
);
