import { cursorOn, typedChars } from "../motion";
import { TYPE, color } from "../theme";

export const Cursor = ({ visible }: { visible: boolean }) => (
  <span
    style={{
      display: "inline-block",
      width: "0.6em",
      height: "1.15em",
      verticalAlign: "-0.22em",
      backgroundColor: color.human,
      opacity: visible ? 1 : 0,
    }}
  />
);

/** Typed text. The cursor is solid while typing, and blinks afterwards only if still waiting. */
export const Typed = ({
  frame,
  start,
  text,
  waits = false,
  suffix = "",
}: {
  frame: number;
  start: number;
  text: string;
  waits?: boolean;
  /** Printed whole by the program once the typed text is complete. */
  suffix?: string;
}) => {
  const shown = typedChars(frame, start, text);
  const typing = frame >= start && shown < text.length;
  const done = shown === text.length;
  return (
    <>
      <span>
        {text.slice(0, shown)}
        {done ? suffix : null}
      </span>
      <Cursor visible={typing || (done && waits && cursorOn(frame - start))} />
    </>
  );
};

export const PromptPrefix = ({ branch }: { branch: string | null }) => (
  <span style={{ color: color.inkMuted }}>
    you@laptop{" "}
    {branch ? (
      <span style={{ color: color.humanStrong, fontWeight: 700 }}>
        ({branch}){" "}
      </span>
    ) : null}
    ${" "}
  </span>
);

export const promptStyle = { ...TYPE.code, color: color.human };
