import type { ReactNode } from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DUR,
  SCENES,
  TOTAL_FRAMES,
  badgeIn,
  cursorOn,
  enter,
  progress,
  staggerStart,
} from "../motion";
import { LAYOUT, TYPE, border, color, radius, space } from "../theme";
import { COMMANDS, type Command } from "../commands";
import { CheckMark } from "./Marks";
import { Cursor, PromptPrefix, Typed, promptStyle } from "./Prompt";

const STEPS = ["plan", "delegate", "check", "own"] as const;
const TABS = ["PLAN.md", "terminal", "diff", "PR #42"] as const;

type SceneKey = keyof typeof SCENES;

/** Which tab, branch and typed command the persistent frame shows in each scene. */
const FRAME_STATE: Record<
  SceneKey,
  {
    tab: number | null;
    branch: string | null;
    command?: Command;
    /** Scene frame from which the prompt stops waiting (another prompt has the cursor). */
    idleUntil?: number;
    hidePrompt?: boolean;
  }
> = {
  title: {
    tab: null,
    branch: null,
    command: COMMANDS.title,
  },
  practice: {
    tab: null,
    branch: null,
    command: COMMANDS.practice,
  },
  plan: { tab: 0, branch: "plan" },
  delegate: {
    tab: 1,
    branch: "delegate",
    command: COMMANDS.delegate,
  },
  check: { tab: 2, branch: "check" },
  own: { tab: 3, branch: "own", idleUntil: COMMANDS.own.start },
  students: {
    tab: null,
    branch: "main",
    command: COMMANDS.students,
  },
  disagree: {
    tab: null,
    branch: "main",
    command: COMMANDS.disagree,
  },
  // The last prompt belongs under the checklist, so the scene draws its own.
  practiceLoop: { tab: 1, branch: "main", hidePrompt: true },
};

const ORDER = Object.keys(SCENES) as SceneKey[];
const sceneAt = (frame: number) =>
  ORDER.filter((key) => SCENES[key].from <= frame).pop() ?? ORDER[0];

const STEP_START = STEPS.map((step) => SCENES[step].from);
const STEP_END = STEPS.map((step) => SCENES[step].from + SCENES[step].duration);

const TitleBar = () => (
  <div
    style={{
      height: LAYOUT.titleH,
      display: "flex",
      alignItems: "center",
      gap: space[2],
      padding: `0 ${LAYOUT.content.padX}px`,
      backgroundColor: color.surfaceRaised,
    }}
  >
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          width: space[2],
          height: space[2],
          borderRadius: "50%",
          backgroundColor: color.inkMuted,
        }}
      />
    ))}
    <div style={{ ...TYPE.label, color: color.ink, marginLeft: space[1] }}>
      ai-workflow
    </div>
  </div>
);

const TabBar = () => {
  const frame = useCurrentFrame();
  const key = sceneAt(frame);
  const index = ORDER.indexOf(key);
  const previous = index > 0 ? FRAME_STATE[ORDER[index - 1]].tab : null;
  const current = FRAME_STATE[key].tab;
  const t = progress(frame, SCENES[key].from, DUR.fast);

  return (
    <div
      style={{
        height: LAYOUT.tabsH,
        display: "flex",
        backgroundColor: color.surface,
      }}
    >
      {TABS.map((tab, i) => {
        const on =
          i === current && i === previous
            ? 1
            : i === current
              ? t
              : i === previous
                ? 1 - t
                : 0;
        return (
          <div
            key={tab}
            style={{
              ...TYPE.label,
              position: "relative",
              display: "flex",
              alignItems: "center",
              padding: `0 ${space[4]}px`,
              borderRight: `${border.hairline}px solid ${color.border}`,
              color: color.inkMuted,
            }}
          >
            {tab}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                padding: `0 ${space[4]}px`,
                backgroundColor: color.bg,
                color: color.humanStrong,
                opacity: on,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 0,
                  height: border.strong,
                  backgroundColor: color.surfaceBrand,
                }}
              />
              {tab}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const StatusChip = ({ index }: { index: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = enter(frame, staggerStart(index, 60));
  const active = badgeIn(frame, fps, STEP_START[index]);
  const done = progress(frame, STEP_END[index], DUR.fast);

  return (
    <div
      style={{
        ...TYPE.label,
        position: "relative",
        height: 40,
        display: "flex",
        alignItems: "center",
        gap: space[1],
        padding: `0 ${space[2]}px`,
        color: color.inkMuted,
        opacity: e.opacity,
        translate: `0px ${e.translateY}px`,
      }}
    >
      {frame >= STEP_START[index] ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: radius.chip,
            backgroundColor: color.surfaceBrand,
            scale: String(active),
            opacity: 1 - done,
          }}
        />
      ) : null}
      <div style={{ position: "relative", width: 24, height: 24 }}>
        <div
          style={{
            position: "absolute",
            inset: 4,
            border: `${border.hairline}px solid ${color.inkMuted}`,
            backgroundColor:
              frame >= STEP_START[index] ? color.humanStrong : "transparent",
            opacity: 1 - done,
          }}
        />
        <div style={{ position: "absolute", inset: 0, opacity: done }}>
          <CheckMark size={24} />
        </div>
      </div>
      <span
        style={{
          position: "relative",
          color:
            frame >= STEP_START[index] ? color.humanStrong : color.inkMuted,
        }}
      >
        {STEPS[index]}
      </span>
    </div>
  );
};

const StatusBar = () => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: LAYOUT.statusH,
      display: "flex",
      alignItems: "center",
      gap: space[2],
      padding: `0 ${space[2]}px`,
      backgroundColor: color.surface,
      borderTop: `${border.hairline}px solid ${color.border}`,
    }}
  >
    {STEPS.map((step, i) => (
      <StatusChip key={step} index={i} />
    ))}
  </div>
);

/** One prompt line stays put for the whole video; only the branch and the command change. */
const PromptLine = () => {
  const frame = useCurrentFrame();
  const key = sceneAt(frame);
  const state = FRAME_STATE[key];
  const local = frame - SCENES[key].from;
  if (state.hidePrompt) {
    return null;
  }

  const fadeOut = interpolate(
    local,
    [SCENES[key].duration - DUR.transition, SCENES[key].duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const next = ORDER[ORDER.indexOf(key) + 1];
  const promptLeaves = next && FRAME_STATE[next].hidePrompt;
  const { command, idleUntil = Infinity } = state;

  return (
    <div
      style={{
        ...promptStyle,
        position: "absolute",
        left: LAYOUT.content.x + LAYOUT.content.padX,
        top: LAYOUT.content.y + LAYOUT.content.padY,
        opacity: promptLeaves ? fadeOut : 1,
      }}
    >
      <PromptPrefix branch={state.branch} />
      <span style={{ opacity: fadeOut }}>
        {command && local >= command.start ? (
          <Typed frame={local} start={command.start} text={command.text} />
        ) : (
          <Cursor visible={local < idleUntil && cursorOn(local)} />
        )}
      </span>
    </div>
  );
};

/** The editor window that stays on screen for all 90 seconds. Scenes render inside it. */
export const Window = ({ children }: { children: ReactNode }) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(
    progress(frame, 0, DUR.slow),
    interpolate(
      frame,
      [TOTAL_FRAMES - DUR.transition, TOTAL_FRAMES - 1],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      },
    ),
  );

  return (
    <AbsoluteFill style={{ opacity }}>
      <div
        style={{
          position: "absolute",
          left: LAYOUT.window.x,
          top: LAYOUT.window.y,
          width: LAYOUT.window.width,
          height: LAYOUT.window.height,
          backgroundColor: color.bg,
          outline: `${border.hairline}px solid ${color.border}`,
        }}
      >
        <TitleBar />
        <TabBar />
        <StatusBar />
      </div>
      <PromptLine />
      <div
        style={{
          position: "absolute",
          left: LAYOUT.content.x,
          top: LAYOUT.content.y,
          width: LAYOUT.content.width,
          height: LAYOUT.content.height,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
