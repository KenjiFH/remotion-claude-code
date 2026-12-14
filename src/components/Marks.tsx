import type { ReactNode } from "react";
import { color } from "../theme";

/** Status glyphs as SVG, since the mono web font does not ship them. Square caps, miter joins. */
const Mark = ({
  size,
  stroke,
  children,
}: {
  size: number;
  stroke: string;
  children: ReactNode;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={stroke}
    strokeWidth={3}
    strokeLinecap="square"
    strokeLinejoin="miter"
    style={{ flex: "none", display: "block" }}
  >
    {children}
  </svg>
);

type MarkProps = { size?: number; stroke?: string };

export const CheckMark = ({ size = 32, stroke = color.added }: MarkProps) => (
  <Mark size={size} stroke={stroke}>
    <path d="M4 12.5 L9.5 18 L20 6.5" />
  </Mark>
);

export const CrossMark = ({ size = 32, stroke = color.removed }: MarkProps) => (
  <Mark size={size} stroke={stroke}>
    <path d="M5.5 5.5 L18.5 18.5 M18.5 5.5 L5.5 18.5" />
  </Mark>
);

export const OpenMark = ({ size = 32, stroke = color.inkMuted }: MarkProps) => (
  <Mark size={size} stroke={stroke}>
    <circle cx="12" cy="12" r="8" />
  </Mark>
);
