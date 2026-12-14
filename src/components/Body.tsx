import type { CSSProperties, ReactNode } from "react";
import { LAYOUT, TYPE, color } from "../theme";

/** The scene area under the persistent prompt line. */
export const Body = ({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}) => (
  <div
    style={{
      position: "absolute",
      left: LAYOUT.content.padX,
      right: LAYOUT.content.padX,
      top: LAYOUT.bodyY,
      bottom: LAYOUT.content.padY,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Line-number gutter: the design system runs it down the left of every file. */
export const Numbered = ({
  n,
  children,
}: {
  n: number;
  children: ReactNode;
}) => (
  <div style={{ display: "flex", alignItems: "baseline" }}>
    <span
      style={{
        ...TYPE.label,
        width: 40,
        marginRight: 24,
        textAlign: "right",
        color: color.inkMuted,
        fontWeight: 400,
        flex: "none",
      }}
    >
      {n}
    </span>
    <div>{children}</div>
  </div>
);
