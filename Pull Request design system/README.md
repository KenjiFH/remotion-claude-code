# Pull Request — design system

A design system for a code-generated (Remotion) explainer: **how people in tech actually use AI at work**, made for CS majors at UW Bothell. Built from scratch from a written brief: no logo, codebase, or Figma was supplied. Where a mark would go, the series name is set in type.

**Files:** `tokens.ts` (source of truth for Remotion code: frames, helpers, scene slots) · `tokens.json` (the same values as design tokens; the page compiles them to CSS custom properties) · `components/` (one card per component, with its contract) · this README.

## Using this system

This system is for generating on-brand scenes and assets for the "Pull Request" explainer video: UW husky purple, the code-review metaphor, Remotion.

- **Tokens.** Every value is a CSS custom property named after its token: colors `--bg`, `--surface`, `--ink`, `--ai`, `--added` … (roles alias the raw palette, `--husky-purple`, `--light-purple` …); families `--font-display`, `--font-sans`, `--font-mono`; spacing `--space-1` … `--space-24`; `--radius-none`, `--radius-chip`; borders `--border-hairline`, `--border-thick`; easing `--ease-merge`, `--ease-revert`, `--ease-linear`; durations `--dur-fast` … `--dur-scene`. Pick role tokens (`--ai`, `--surface-raised`), not raw palette tokens, in new work.
- **There is one theme, Dark.** The video is always near-black.
- **Frames are canonical.** Motion in `tokens.json` is in ms at 30 fps for CSS previews. Video code times everything in frames from `tokens.ts` (`sec()`, `beats()`, `onBeat()`, `readingFrames()`, `streamedChars()`, `shakeX()`), plus the values the token format can't hold: `events`, `transitions`, `scenes`, `anchor`, `code`, `syntax`, `audio`, `naming`, `render`.
- **Fonts** are Google-hosted: Bricolage Grotesque, Atkinson Hyperlegible Next and JetBrains Mono (`tokens.ts` → `googleFontsUrl`).
- **Sizes are video pixels** on a 1920×1080 canvas. The component cards render at 50%.
- For visual artifacts (slides, mocks, prototypes), build static HTML from these tokens and cards. For production code, read `tokens.ts` and the rules below.

---

## (a) Concept

The whole video is framed as a pull request that viewers review. Each chapter is a commit (`feat: AI for debugging`, `test: AI writes the tests`, `fix: where it goes wrong`). On screen, authorship is always visible. Anything the model writes appears in **light purple** and streams in one character at a time behind a block cursor. Anything a person writes appears in **white** all at once. Deleted lines get a strike-through, then collapse. When a person reviews AI output and accepts it, a **husky-purple fill** sweeps under the line and the text turns white: *once you review it, you own it*. The canvas is near-black with flat, hard-edged surfaces, and the line-number gutter runs down every scene. Purple is the one signature color, and it is used to tell viewers who wrote what. It is never there just for decoration.

**Signature move:** light purple streams → purple fill → white. (AI drafts, a person reviews, the person owns the result.)

---

## Visual foundations

**Color.** Purple, black and white only. Depth comes from stepping through surfaces, never from shadows: `bg #0D0B14` → `surface #15111F` → `surface-raised #2E1A52` → `surface-brand #4B2E83`. `#4B2E83` is never used for text on dark (1.9:1). It is for fills, connectors and chapter cards only. Light purple `#B9A7E0` is **reserved for AI authorship**: AI text, the AI cursor, AI bubble borders and AI diff markers. Don't use it for emphasis. Green `#86B89A`, red `#D98C8C` and amber `#D9B26A` appear only in diffs and status, and always with a `+`, `−` or `▲` glyph.

**Type.** Three families, all from Google Fonts:
- **Bricolage Grotesque** (display): ink traps and a slightly irregular rhythm make it feel made by a person, not like a SaaS hero. Its optical-size axis keeps 168px titles tight.
- **Atkinson Hyperlegible Next** (explanation and captions): designed by the Braille Institute so I/l/1 and O/0 can't be confused. That matters on phones, under compression, and for low-vision viewers.
- **JetBrains Mono** (code, terminal, labels): tall x-height and open apertures at 28–40px. **Ligatures are off** because students need to see the `!=` they will actually type. The slashed zero is on.

Scale (px at 1920×1080, never below 28): stat 240 · display 168 · h1 112 · h2 80 · h3 56 · body-L 44 · body 36 · caption 40 · label 28 · code-L 40 · code 32 · code-S 28. Measure: 52ch for prose, 18ch for headings, 72 columns for full-bleed code, 44 for split panes. Tracking tightens as size grows (−0.04em at stat size, 0 for body text, +0.02em for mono labels).

**Code typography.** 2-space tabs, line numbers always on, `+/−/▸/▲` marker column, no soft-wrap, at most 14 visible lines at 32px. A highlighted line gets a full-width `#2E1A52` row and a bold white line number, with no left bar. **Syntax theme "Authorship":** hue is reserved for authorship, so syntax is shown through *weight and style*. Human code: keywords and functions in white bold, identifiers in off-white, strings in italic, comments and punctuation in muted ink. AI code uses the same weight logic in a single light-purple ramp. Errors get a red wavy underline plus `▲` in the gutter.

**Layout.** 16:9 canvas with 12 columns of 112px, 32px gutters and 112px side margins. Text sits within 96px of the top. The bottom 160px is reserved for captions. Spacing is on an 8px scale (8, 16, 24, 32, 48, 64, 96, 128, 192). 9:16 Shorts use 4 columns with 64px margins, 224px clear at the top and 384px clear at the bottom (platform UI). **Fixed anchors:** the chapter label sits top-left at (112, 48) and the progress tracker top-right at the same baseline. The lower-third box is at (112, 760) and spans 7 columns. Captions are at (112, 952), left-aligned, max 2 lines.

**Shape.** Corner radius is 0 everywhere. The one exception is keycaps and chips, at 4px. Borders are at least 2px, since 1px aliases away on YouTube. No shadows, blur, transparency, gradients or textures.

**Scene templates** (slots are in `tokens.ts` → `scenes`): chapter title card (full husky field) · split (concept in 5 columns, code in 7) · full-bleed code · before/after (6|6 with a hard divider) · data/chart · quote or interview · pipeline/flow · outro (husky field). Use the brand field only for chapter cards and the outro, so it marks structure.

---

## Motion language

Everything is measured in frames at 30 fps. Music is 90 BPM, which is **exactly 20 frames per beat**, so beat math never drifts.

- **Easings (only three):** `merge` (0.22,1,0.36,1) for entrances and fills, `revert` (0.64,0,0.78,0) for exits and collapses, and `linear` for streaming and strike draws. Each scene uses at most one eased curve.
- **Durations:** fast 6f · base 12f · slow 24f · beat 20f · scene 40f.
- **Stagger:** code lines 3f, list items 5f, words 2f. More than 6 items reveal as one group.
- **Transitions:** `cut` on a beat is the default (about 80%). `diffWipe` is 20f, a hard-edged husky bar sweeping left to right, used for chapter changes only. `paneSplit` is 12f: the scene slides left and becomes the left pane.

| Event | Motion | Sound |
|---|---|---|
| AI generating | 40 cps prose / 60 cps code, solid block cursor; blinks 8f on/off only when idle | **silent** |
| Human input | instant (0f), no fade | none (terminal typing: key tick) |
| Deletion | strike draws 8f linear → hold 6f → collapse 8f revert | backspace tick |
| Error | one shake: 8px, 9f, 1.5 cycles, decaying | low two-note fall |
| Accept / merge | husky fill L→R 10f merge; ink swaps light purple → white at f5 | soft rising fifth |

**Reading time:** text gets 45f + (words ÷ 3/s), with a minimum of 60f. Code gets 60f + 30f per *highlighted* line. Stats hold for at least 75f. The helpers `readingFrames()` and `codeReadingFrames()` calculate this.

---

## Components (contracts)

Each one has a card under Components, with its preview and rules. Props use the token names.

- **CodeBlock** `{ lines, lang, author: 'human'|'ai', mode: 'plain'|'diff', highlight?: number[], revealFrom?, file? }`. States: revealing (3f line stagger), streaming (AI), static, highlighted, diff. Rule: use one author per block. To mix authors, use diff mode with `▸` markers on the AI lines.
- **Terminal** `{ prompt='$', commands: {text, author, output?}[], cwd? }`. Human commands type at 14 cps with seeded jitter. AI or agent commands stream in light purple. Output appears instantly in muted ink.
- **ChatBubble** `{ author, text, label? }`. Human bubbles: `surface` fill, off-white text, label "you". AI bubbles: `surface-raised` fill with a 2px light-purple border, light-purple text, label "model". Both are square and left-aligned, never in a left/right chat layout.
- **Annotation** `{ kind: 'underline'|'circle'|'arrow'|'bracket', target, note? }`. 4px light-purple or white stroke that draws on over 12f. Notes in 28px mono. Max 2 per scene.
- **LowerThird** `{ name, role }`. Sits at the fixed anchor on a surface block. Name in h3 white, role in label muted.
- **StatCard** `{ value, unit?, label, source }`. Stat size in white. A source line is required, and without one you can't use the card.
- **FlowNode / Connector** `{ label, author, state: 'idle'|'active'|'done'|'failed' }`. Square nodes; human nodes are white-outlined, AI nodes light-purple-outlined. Connectors are 4px husky lines with square ends. Failed nodes show `▲` and shake once.
- **Chart (bar, line, stacked bar)**: husky for the primary series, light purple only when the series *is* AI output, muted ink for comparisons. Direct labels, no legend, no gridlines beyond the baseline.
- **DoDont** `{ kind, title, body }`. Do: `+` plus green marker; Don't: `−` plus red marker. Same surface for both.
- **ChapterTitle** `{ n, type, title, hash }`. Husky field, `feat:` in mono white, title in display, 7-character hash.
- **ProgressTracker** `{ chapters, current }`. Commit graph made of square nodes: done ones filled husky, the current one outlined light purple, future ones muted outline.

---

## Iconography and motifs

Lucide (CDN) set to a **24 grid, 2px stroke, square caps and miter joins**, rendered at 36, 48 or 96px. Tool logos are monochrome and at most 64px tall. No emoji, stock icons or illustrations. Unicode glyphs serve as diff markers: `+ − ▸ ▲ █`.
Motifs: **block cursor** █ (AI is typing), **line-number gutter** (down the left of every scene, including title cards), **diff markers**, **7-character commit hashes** as chapter IDs.

## Audio

Ticks for human typing, **silence for AI streaming**, a backspace tick for deletion, a low fall for errors, a rising fifth for merges. Music: minimal and warm at 90 BPM, with muted keys, plucked bass and brushed drums. No risers, drops or whooshes. Loudness: −16 LUFS integrated for the program and voice, music ducked 12–18 dB under voice (default 15) with 6f attack and 12f release, SFX around −26 LUFS, −1 dBTP true peak.

## Copy and tone

Use sentence case everywhere, including commit titles (`fix: when the model is wrong`). Limits: headline 8 words, on-screen body 25 words, bullets 3 per scene. Speak as a peer ("you'll", "we"). Avoid "revolutionize", "game-changer", "magic", "10x", "supercharge" and "unlock".
**Terms:** *model* (not "the AI"), *assistant* (chat or IDE tool), *agent* (takes actions by itself), *prompt*, *context* (what the model can see), *suggestion* (inline completion), *review* (a human checking output). Say "wrong" or "made up" rather than "hallucinated" after defining it once.
**Captions** are required and burned in. Atkinson 40px off-white on a solid `#0D0B14` band, 42 characters per line, 2 lines, 1.2–6s each, left-aligned to the grid.
**Honesty:** every chapter shows at least one real failure (wrong output, a confident fabrication, a missed edge case), the fix, and who caught it.

## Accessibility

The full contrast table is in `tokens.ts → contrast`. All text pairs pass AA. **Banned pairs:** husky purple text on black (1.9) and muted ink on husky (4.1). Light purple on husky (4.8) is allowed at 36px and up only. Diffs never rely on hue: they always carry a `+`/`−` glyph, removed lines are struck through, and added lines are left plain. Green and red were picked to differ in lightness, so they stay distinct under deuteranopia. No flashes or strobes: the cursor blinks below 2 Hz, and nothing changes more than 3 times per second.

## Technical

1920×1080 at 30 fps, h264 at CRF 16. Time is handled in frames only (`sec()`, `beats()`, `bars()`, `onBeat()`). Randomness is seeded only (`seeded(n)` or Remotion `random(seed)`), never `Math.random()`. Fonts are loaded before render (`delayRender` on `document.fonts.ready`). Prefer SVG to raster. **Naming:** scenes are `ch03_s02_split.tsx`, compositions `Ch03Debugging`, assets `{type}_{name}_{variant}.ext` (`icon_bug_48.svg`, `sfx_key-tick_03.wav`). To use another framework, keep tokens.ts and swap Remotion's `useCurrentFrame()` for that framework's clock.

## Rules of exclusion (banned)

1. Gradients of any kind, especially blue-to-purple. 2. Drop shadows, glows, blur, glassmorphism. 3. Rounded cards (radius above 4). 4. Centered layouts: everything aligns left to the grid. 5. Emoji. 6. Stock icons, stock illustrations, robot or brain imagery. 7. Whooshes, risers, swooshes. 8. More than 3 fonts. 9. More than one eased curve per scene. 10. Light purple used for anything that isn't AI-authored. 11. Fades on human text. 12. Bounce or elastic easing. 13. Text under 28px. 14. Animating colour alone to convey meaning.

## Distinctiveness checks

- **Squint test:** blurred, you still see a near-black field, a thin vertical gutter on the left, a strong left-aligned block, and one flat purple mass. ✔
- **Logo swap test:** the authorship rule is tied to UW's husky purple and to the pull-request framing. A different channel would have to adopt both the palette and the thesis. ✔
- **Signature move:** light purple streams → purple fill → white.

---

## (d) Usage guide: building a new scene

1. **Pick a template** from `scenes` and don't invent layouts. If the content doesn't fit, split it into two scenes.
2. **Lay out on the grid** with `col()` and `span()`. Leave the anchors (chapter label, tracker, lower-third, captions) alone.
3. **Mark authorship first.** Before styling anything, tag every string `author: 'human' | 'ai'`. Color and motion follow from that tag, so never pick them by hand.
4. **Choose one easing** for the scene (usually `merge`). Streaming and strikes are always `linear`.
5. **Time it in beats.** Start key events at `onBeat(frame)`. Hold for `readingFrames(text)` or `codeReadingFrames(n)`, then round up to the next beat.
6. **Show the failure.** If the scene shows AI succeeding, decide where the review or catch happens.
7. **Check:** every text pair is in the contrast table, every color cue has a glyph, nothing is under 28px, no banned items, captions are in place.
