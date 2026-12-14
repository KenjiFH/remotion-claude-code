import { useCurrentFrame } from "remotion";
import { Body } from "../../../components/Body";
import { Line } from "../../../components/Line";
import { CheckMark } from "../../../components/Marks";
import { PRComment } from "../../../components/PRComment";
import {
  DUR,
  EASE,
  STAGGER,
  enter,
  progress,
  staggerStart,
} from "../../../motion";
import { TYPE, border, color, radius, space } from "../../../theme";

const AGENTS = [
  { name: "agent-1", task: "add filter" },
  { name: "agent-2", task: "write tests" },
  { name: "agent-3", task: "update docs" },
];
const PANE = { width: 860, height: 92, gap: 16 };
const PANEL = { x: 1000, width: 664, height: 308 };
const SPINNER = ["|", "/", "-", "\\"];
const SPLIT = 110;

const Pane = ({ index }: { index: number }) => {
  const frame = useCurrentFrame();
  const appear = enter(frame, 80);
  const split = progress(frame, SPLIT, DUR.slow, EASE.move);
  // Panes 2 and 3 slide out from behind pane 1.
  const offset = index * (PANE.height + PANE.gap);
  const done = progress(frame, staggerStart(index, 230));

  return (
    <div
      style={{
        ...TYPE.code,
        position: "absolute",
        zIndex: AGENTS.length - index,
        left: 0,
        top: offset,
        width: PANE.width,
        height: PANE.height,
        display: "flex",
        alignItems: "center",
        gap: space[3],
        padding: `0 ${space[3]}px`,
        backgroundColor: color.surface,
        border: `${border.hairline}px solid ${color.borderStrong}`,
        color: color.ai,
        opacity: index === 0 ? appear.opacity : frame < SPLIT ? 0 : 1,
        translate: `0px ${index === 0 ? appear.translateY : -(1 - split) * offset}px`,
      }}
    >
      <span style={{ color: color.inkMuted }}>{AGENTS[index].name}</span>
      <span>{AGENTS[index].task}</span>
      <div
        style={{
          position: "relative",
          marginLeft: "auto",
          width: 240,
          height: 48,
        }}
      >
        <span style={{ position: "absolute", right: 0, opacity: 1 - done }}>
          {SPINNER[Math.floor(frame / 3) % SPINNER.length]}
        </span>
        <div
          style={{
            position: "absolute",
            right: 0,
            display: "flex",
            alignItems: "center",
            gap: space[1],
            opacity: done,
          }}
        >
          <CheckMark />
          PR opened
        </div>
      </div>
    </div>
  );
};

/** AGENTS.md feeds every pane. Lines draw from the file toward the agents. */
const Connectors = () => {
  const drawn = progress(useCurrentFrame(), 180, DUR.slow, EASE.move);
  const width = PANEL.x - PANE.width;
  const middle = width / 2;
  const from = PANEL.height / 2;

  return (
    <svg
      width={width}
      height={PANEL.height}
      style={{ position: "absolute", left: PANE.width, top: 0 }}
      fill="none"
      stroke={color.borderStrong}
      strokeWidth={border.connector}
    >
      {AGENTS.map((agent, i) => (
        <path
          key={agent.name}
          d={`M ${width} ${from} H ${middle} V ${i * (PANE.height + PANE.gap) + PANE.height / 2} H 0`}
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - drawn}
          opacity={drawn > 0 ? 1 : 0}
        />
      ))}
    </svg>
  );
};

const RULES = [
  "- run tests before opening a PR",
  "- never hardcode credentials",
];

export const Delegate = () => (
  <>
    <Body>
      {AGENTS.map((agent, i) => (
        <Pane key={agent.name} index={i} />
      ))}
      <Connectors />
      <Line
        name="AGENTS.md"
        start={165}
        style={{
          position: "absolute",
          left: PANEL.x,
          top: 0,
          width: PANEL.width,
          height: PANEL.height,
          backgroundColor: color.surface,
          border: `${border.hairline}px solid ${color.borderStrong}`,
        }}
      >
        <div
          style={{
            ...TYPE.label,
            padding: `${space[2]}px ${space[3]}px`,
            borderBottom: `${border.hairline}px solid ${color.border}`,
            color: color.humanStrong,
            fontWeight: 700,
          }}
        >
          AGENTS.md
        </div>
        <div style={{ padding: `${space[3]}px ${space[3]}px` }}>
          {RULES.map((rule, i) => (
            <Line
              key={rule}
              name="Rule"
              start={staggerStart(i, 169, STAGGER.lines)}
              style={{ marginBottom: space[1] }}
            >
              {rule}
            </Line>
          ))}
        </div>
      </Line>
      <Line
        name="Agent definition"
        start={125}
        style={{
          ...TYPE.label,
          position: "absolute",
          left: 0,
          top: PANEL.height + space[3],
          padding: `${space[1]}px ${space[2]}px`,
          borderRadius: radius.chip,
          backgroundColor: color.surfaceRaised,
          color: color.human,
        }}
      >
        <span style={{ color: color.humanStrong, fontWeight: 700 }}>agent</span>
        {" = an AI tool that carries out a multi-step task"}
      </Line>
    </Body>
    <PRComment
      name="Quote David"
      start={190}
      exitStart={282}
      person="David"
      role="SDE II at Amazon"
      quote="I made an agent that's for our on-call."
    />
  </>
);
