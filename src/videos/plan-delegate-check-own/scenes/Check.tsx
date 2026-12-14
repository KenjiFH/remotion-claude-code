import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { Body } from "../../../components/Body";
import { Line } from "../../../components/Line";
import { CheckMark, CrossMark, OpenMark } from "../../../components/Marks";
import { PRComment } from "../../../components/PRComment";
import {
  DUR,
  EASE,
  STAGGER,
  exit,
  progress,
  staggerStart,
} from "../../../motion";
import { TYPE, border, color, space } from "../../../theme";

const CODE = [
  "export function buildCache(keys) {",
  "  const cache = new Map();",
  "  keys.forEach(k => cache.set(k, load(k)));",
  "  return cache;",
  "}",
];
const METHODS = [
  "test against a baseline",
  "second AI reviews",
  "you read the diff",
];
const LEFT = 960;

const Row = ({ mark, children }: { mark: ReactNode; children: ReactNode }) => (
  <div style={{ display: "flex", alignItems: "center", gap: space[2] }}>
    {mark}
    <span>{children}</span>
  </div>
);

const Diff = () => (
  <Line
    name="Diff file"
    start={15}
    style={{
      backgroundColor: color.surface,
      border: `${border.hairline}px solid ${color.border}`,
    }}
  >
    <div
      style={{
        ...TYPE.label,
        display: "flex",
        justifyContent: "space-between",
        padding: `${space[2]}px ${space[3]}px`,
        borderBottom: `${border.hairline}px solid ${color.border}`,
      }}
    >
      <span>src/cache.ts</span>
      <span style={{ color: color.added }}>+5</span>
    </div>
    <div style={{ padding: `${space[2]}px 0` }}>
      {CODE.map((code, i) => (
        <Line
          key={code}
          name="Diff line"
          start={staggerStart(i, 19, STAGGER.lines)}
          style={{ color: color.ai, backgroundColor: color.addedWash }}
        >
          <span
            style={{
              color: color.added,
              fontWeight: 700,
              padding: `0 ${space[2]}px 0 ${space[3]}px`,
            }}
          >
            +
          </span>
          {code}
        </Line>
      ))}
    </div>
  </Line>
);

const Startup = () => {
  const frame = useCurrentFrame();
  const seconds = Math.round(40 * progress(frame, 150, DUR.slow, EASE.move));
  return (
    <Line
      name="Startup vs baseline"
      start={150}
      style={{ display: "flex", gap: space[8], marginTop: space[2] }}
    >
      <div>
        <div style={{ ...TYPE.label, color: color.inkMuted }}>startup:</div>
        <div style={{ ...TYPE.stat, color: color.removed }}>
          {String(seconds).padStart(2, " ")} s
        </div>
      </div>
      <div>
        <div style={{ ...TYPE.label, color: color.inkMuted }}>baseline:</div>
        <div style={{ ...TYPE.stat, color: color.humanStrong }}>5 ms</div>
      </div>
    </Line>
  );
};

export const Check = () => {
  const frame = useCurrentFrame();
  const dim = 1 - 0.5 * progress(frame, 130);
  // The diff clears the area before the method rows land, which keeps the frame under 10 lines.
  const leave = exit(frame, 250);

  return (
    <>
      <Body>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: LEFT,
            opacity: Math.min(dim, leave.opacity),
            translate: `0px ${leave.translateY}px`,
          }}
        >
          <Diff />
        </div>
        <div style={{ position: "absolute", left: 0, top: 0, width: LEFT }}>
          {METHODS.map((method, i) => (
            <Line
              key={method}
              name="Method"
              start={staggerStart(i, 250)}
              style={{ ...TYPE.codeL, marginBottom: space[2] }}
            >
              <Row mark={<OpenMark size={40} />}>{method}</Row>
            </Line>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: LEFT + space[12],
            right: 0,
            top: 0,
          }}
        >
          {["lint", "types", "tests"].map((check, i) => (
            <Line key={check} name="CI check" start={staggerStart(i, 55)}>
              <Row mark={<CheckMark />}>{check}</Row>
            </Line>
          ))}
          <Line
            name="Benchmark fails"
            start={135}
            duration={DUR.fast}
            style={{
              ...TYPE.codeL,
              marginTop: space[2],
              color: color.removed,
              fontWeight: 700,
            }}
          >
            <Row mark={<CrossMark size={40} />}>benchmark</Row>
          </Line>
          <Startup />
        </div>
      </Body>
      <PRComment
        name="Quote Johnston"
        start={300}
        exitStart={402}
        person="Travis Johnston"
        role="Graphics Engineer"
        quote="the most important thing is getting a baseline before you touch anything."
      />
    </>
  );
};
