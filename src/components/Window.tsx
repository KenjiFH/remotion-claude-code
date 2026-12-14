import type { ReactNode } from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DUR,
  badgeIn,
  cursorOn,
  enter,
  progress,
  staggerStart,
} from "../motion";
import { LAYOUT, TYPE, border, color, radius, space } from "../theme";
import { totalFrames, type VideoConfig } from "../video";
import { CheckMark } from "./Marks";
import { Cursor, PromptPrefix, Typed, promptStyle } from "./Prompt";

type Props = { video: VideoConfig };

const sceneAt = ({ scenes }: VideoConfig, frame: number) => {
  const order = Object.keys(scenes);
  return order.filter((key) => scenes[key].from <= frame).pop() ?? order[0];
};

const TitleBar = ({ video }: Props) => (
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
      {video.title}
    </div>
  </div>
);

const TabBar = ({ video }: Props) => {
  const frame = useCurrentFrame();
  const order = Object.keys(video.scenes);
  const key = sceneAt(video, frame);
  const index = order.indexOf(key);
  const previous = index > 0 ? video.frames[order[index - 1]].tab : null;
  const current = video.frames[key].tab;
  const t = progress(frame, video.scenes[key].from, DUR.fast);

  return (
    <div
      style={{
        height: LAYOUT.tabsH,
        display: "flex",
        backgroundColor: color.surface,
      }}
    >
      {video.tabs.map((tab, i) => {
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

const StatusChip = ({ video, index }: Props & { index: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { label, scene } = video.steps[index];
  const { from, duration } = video.scenes[scene];
  const e = enter(frame, staggerStart(index, video.stepsAt));
  const active = badgeIn(frame, fps, from);
  const done = progress(frame, from + duration, DUR.fast);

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
      {frame >= from ? (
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
            backgroundColor: frame >= from ? color.humanStrong : "transparent",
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
          color: frame >= from ? color.humanStrong : color.inkMuted,
        }}
      >
        {label}
      </span>
    </div>
  );
};

const StatusBar = ({ video }: Props) => (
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
    {video.steps.map((step, i) => (
      <StatusChip key={step.label} video={video} index={i} />
    ))}
  </div>
);

/** One prompt line stays put for the whole video; only the branch and the command change. */
const PromptLine = ({ video }: Props) => {
  const frame = useCurrentFrame();
  const order = Object.keys(video.scenes);
  const key = sceneAt(video, frame);
  const state = video.frames[key];
  const local = frame - video.scenes[key].from;
  if (state.hidePrompt) {
    return null;
  }

  const fadeOut = interpolate(
    local,
    [video.scenes[key].duration - DUR.transition, video.scenes[key].duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const next = order[order.indexOf(key) + 1];
  const promptLeaves = next && video.frames[next].hidePrompt;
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

/** The editor window that stays on screen for the whole video. Scenes render inside it. */
export const Window = ({
  video,
  children,
}: Props & { children: ReactNode }) => {
  const frame = useCurrentFrame();
  const total = totalFrames(video);
  const opacity = Math.min(
    progress(frame, 0, DUR.slow),
    interpolate(frame, [total - DUR.transition, total - 1], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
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
        <TitleBar video={video} />
        <TabBar video={video} />
        <StatusBar video={video} />
      </div>
      <PromptLine video={video} />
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
