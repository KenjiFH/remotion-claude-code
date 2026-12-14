# CodeBlock

A code panel that shows who wrote each line: human code in the white ramp, AI code in light purple.

**Props:** `{ lines, lang, author: 'human'|'ai', mode: 'plain'|'diff', highlight?: number[], revealFrom?, file? }`

**States:** revealing (3f line stagger), streaming (AI), static, highlighted, diff.

**Rules**
- Use one author per block. To mix authors, use diff mode with `▸` markers on the AI lines.
- 2-space tabs, line numbers always on, a `+/−/▸/▲` marker column, no soft-wrap, at most 14 visible lines at 32px.
- A highlighted line gets a full-width `surface-raised` row and a bold `ink-strong` line number, with no left bar.
- Ligatures off, slashed zero on (`"liga" 0, "calt" 0, "zero" 1`).
- Syntax uses the "Authorship" theme: weight and style, never hue (see SyntaxTheme).

**The consumer provides:** the source lines, normalised to 2-space tabs and reformatted to fit 72 columns (44 in a split pane).
