import { loadFont as loadSans } from "@remotion/google-fonts/AtkinsonHyperlegibleNext";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import type { CSSProperties } from "react";
import {
  border,
  code,
  color,
  easing,
  font,
  radius,
  space,
  type,
} from "../Pull Request design system/tokens";

// Remotion blocks rendering until these have loaded.
loadMono("normal", { weights: ["400", "500", "700"], subsets: ["latin"] });
loadSans("normal", { weights: ["400", "500", "700"], subsets: ["latin"] });

export { border, color, easing, font, radius, space };

const text = (name: keyof typeof type): CSSProperties => ({
  fontFamily: font[type[name].family],
  fontSize: type[name].size,
  lineHeight: type[name].lineHeight,
  letterSpacing: type[name].tracking,
  fontWeight: type[name].weight,
  fontVariantLigatures: "none",
});

const mono: CSSProperties = {
  fontFamily: font.mono,
  fontFeatureSettings: code.fontFeatureSettings,
  letterSpacing: 0,
  whiteSpace: "pre",
};

/** Type styles, all built from the design system scale. */
export const TYPE = {
  headline: { ...text("h3"), ...mono },
  codeL: { ...text("codeL"), ...mono },
  code: { ...text("code"), ...mono },
  label: { ...text("label"), ...mono },
  quote: { ...text("body"), lineHeight: 1.25 },
  stat: { ...text("h2"), ...mono, fontWeight: 700 },
  caption: text("caption"),
} satisfies Record<string, CSSProperties>;

/** The editor window. Text stays inside the 96 / 54 px safe area; captions sit under the window. */
const TITLE_H = 48;
const TABS_H = 56;
const STATUS_H = 56;
const windowBox = { x: 96, y: 54, width: 1728, height: 856 };
const contentY = windowBox.y + TITLE_H + TABS_H;
export const LAYOUT = {
  window: windowBox,
  titleH: TITLE_H,
  tabsH: TABS_H,
  statusH: STATUS_H,
  content: {
    x: windowBox.x,
    y: contentY,
    width: windowBox.width,
    height: windowBox.y + windowBox.height - STATUS_H - contentY,
    padX: space[4],
    padY: space[3],
  },
  /** Scene content starts under the persistent prompt line. */
  bodyY: 88,
  /** Centered, with the last line on the bottom safe margin. */
  captions: { bottom: 54, width: 900 },
} as const;
