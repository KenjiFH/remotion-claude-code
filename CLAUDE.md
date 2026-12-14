# Explainer videos in Remotion

Each video is one Remotion composition. All videos share the same editor window, components, motion tokens and design system. Only the script, the config and the scenes are new.

## Workflow: from `script.md` to a video

When asked to create, write or continue a video, look for `script.md` in this folder first.

- **No `script.md`:** say so and ask for one. Do not invent a topic, narration or quotes.
- **`script.md` exists:** it is the source for the next video. Follow the steps below.
- Scripts at `src/videos/<slug>/script.md` belong to videos already built. Do not rebuild those.

1. **Read** `script.md`, `Pull Request design system/README.md`, and the skills listed below.
2. **Complete the choreography.** Every scene needs its length, its narration, and a table of frame, element and motion. If the script lacks any of this, work it out with the rules in this file and save it as `src/videos/<slug>/choreography.md`. Leave the script's own words unchanged.
3. **Open Remotion Studio** so the user can watch the work.
4. **Create `src/videos/<slug>/`**, using `src/videos/plan-delegate-check-own/` as the model:
   - `config.ts`: scene lengths, window title, tabs, steps, typed commands, narration, sound cues and music, as a `VideoConfig` (`src/video.ts`)
   - `scenes/`: one component per scene
   - `index.tsx`: passes the config and the scenes to `VideoShell`
5. **Register** a new `<Composition>` in `src/Root.tsx`. Keep the existing ones.
6. **Verify** with the checklist at the end of this file.
7. **Archive the script:** move `script.md` to `src/videos/<slug>/script.md`, so this folder is ready for the next one.

Render the final MP4 only when the user asks: `npx remotion render <CompositionId> out/<slug>-1080p.mp4`.

### What a script should contain

Topic and audience, then for each scene: its length, the narration, what is on screen, and any quotes with name and role. Frame tables are optional. Keep quotes verbatim and never make up quotes, names, numbers or sources. If something like this is missing, ask.

## Skills

Start with `remotion-best-practices`, which routes to the others. For a new video also load `remotion-create`, `remotion-markup` and `remotion-interactivity`. Load `remotion-captions`, `remotion-render` or `remotion-studio` when the task reaches them.

## Design system

`Pull Request design system/` is the only source of colors, fonts, type sizes, spacing, radii and easings.

- Read its `README.md` before designing a scene, and `components/<Name>/README.md` before building one of its components.
- In code, import from `src/theme.ts`, which wraps its `tokens.ts`. If a token is missing there, export it from `theme.ts`. Never type a raw value into a scene.
- Do not edit the design system folder as part of making a video.
- Light purple (`color.ai`) means AI wrote it. Never use it as decoration.

**When rules conflict**, this order wins: `script.md`, then this file, then the existing shared components, then the design system README. These differences from the README are deliberate, so every video matches the first one:

| Topic | Use this | Not the README's |
| --- | --- | --- |
| Human text | Fades and rises in with `enter()` | Instant, no fade |
| Scene changes | 12-frame crossfade inside the window | Cut on the beat |
| Durations and stagger | `DUR` and `STAGGER` in `src/motion.ts` | `duration` and `stagger` in `tokens.ts` |
| Step badges | `badgeIn()` spring | No springs |
| Captions | Centered under the window, no band | Left-aligned on a solid band |
| Typed commands | 1 character per frame, 2 when over 30 characters | 14 characters per second |

## Shared code

| File | Holds |
| --- | --- |
| `src/motion.ts` | Output size, fps, durations, easings, distances, animation helpers |
| `src/theme.ts` | Design system tokens, type styles, window layout |
| `src/video.ts` | `VideoConfig`, `timeline()`, `totalFrames()` |
| `src/components/` | `VideoShell`, `Window`, `Body`, `Line`, `PRComment`, `Marks`, `Prompt`, `Captions`, `Sfx`, `Music` |

Reuse these before writing anything new. Anything specific to one video goes in that video's folder. If you change a shared file, every existing video must still look and sound the same, unless the user asked for the change. Compare renders from before and after.

`public/music/` is not in git: it holds Apple library music that must not be shared as a file on its own.

# Motion rules

Read these before writing or changing any animation. Never hardcode durations, easings, distances or colors.

## 1. Output

- 1920×1080 at 30 fps. The length comes from the script.
- Scene lengths go in `timeline()` in the video's `config.ts`. If the script's timing changes, change them there, not in individual components.
- `VideoShell` mounts each scene in a sequence, so `useCurrentFrame()` starts at 0 in every scene. Write all timings relative to the scene.

## 2. Hard rules

1. Everything is a function of the frame. Drive all motion with `interpolate()` or `spring()`, through the helpers in `motion.ts` where one fits.
2. Never use CSS `transition`, CSS `animation`, `setTimeout`, `setInterval`, `requestAnimationFrame` or Framer Motion. They do not render deterministically.
3. Always clamp `interpolate()` with `extrapolateLeft` and `extrapolateRight` set to `'clamp'`.
4. Animate only `opacity`, transforms (translate, scale) and clip or mask reveals. Never animate width, height, top, left or margin.
5. No random values. For variation, use `random('seed')` from Remotion.
6. Load fonts and images with Remotion's APIs (`@remotion/google-fonts`, `staticFile`, `<Img>`).
7. Colors, fonts, spacing and radii come from the design system tokens only.

## 3. Timing

| Token | Frames | Use |
| --- | --- | --- |
| `DUR.fast` | 6 | Icons, checkmarks |
| `DUR.base` | 9 | Text, lower-thirds |
| `DUR.slow` | 15 | Scene-level moves, split-screen slides |
| `DUR.exit` | 6 | All exits |
| `DUR.transition` | 12 | Crossfade between scenes |
| `DUR.hold` | 60 | Minimum hold for any message |

- Enters use `EASE.enter`, exits use `EASE.exit`, repositioning uses `EASE.move`. Exits are faster than enters.
- Nothing moves for longer than `DUR.slow`, except deliberate background loops.
- Siblings stagger by `STAGGER.items` (6 frames), text lines by `STAGGER.lines` (4 frames). Never stagger more than 5 items, or 6 terminal output lines.

## 4. Patterns

- **Default enter:** fade plus a 24 px rise, with `enter()` or `<Line>`.
- **Default exit:** fade plus a small lift, with `exit()`. Exits are not mirrored enters.
- **Headlines:** enter at scene frame 0 and hold to the end. The scene transition takes them out.
- **Step badges:** `badgeIn()`. This is the only place a spring may overshoot.
- **Lower-thirds (quotes):** use `<PRComment>`. Enter once the scene's main visual has landed, hold at least 90 frames, and start the exit 18 frames before the scene ends. Slides in from the left; name and role follow 4 frames after the quote.
- **Checklists:** one item per beat. Each checkmark draws in over `DUR.fast` after its text lands. Items stay once shown.
- **Split screen:** both sides enter together from opposite directions over `DUR.slow` with `EASE.move`. Quote pairs fade in 9 frames apart.
- **Parallel lanes:** one bar splits into lanes over `DUR.slow`, staggered.

## 5. Terminal

- **Typing:** use `<Typed>`, and list the command in `commands` so it gets key ticks.
- **Cursor:** blinks 15 frames on, 15 off, and only while waiting for input.
- **Output lines:** appear whole, never typed.
- **Diff lines:** enter together with their `+` or `-`.
- **Status marks:** `✓` and `✗` land over `DUR.fast`, never with a spring.
- **Spinners and bars:** spinners step through a fixed list, 3 frames per step. Bars fill with `EASE.move`.
- **No scrolling.** Clear the area with a crossfade instead.
- At most 10 lines of text on screen, and three colors in one code block.

## 6. Readability

- Every message stays at least `DUR.hold` frames after it finishes entering.
- The visual for each narrated idea lands within 6 frames of the first word of that idea. Text does not finish entering more than 6 frames after its sentence begins.
- At most one thing moves at a time, plus one background element.
- Keep text 96 px from the left and right edges and 54 px from the top and bottom. Nothing is smaller than 28 px.

## 7. Don'ts

- No bounce, wobble, elastic or overshoot except on step badges.
- No spring on text.
- No motion on error or warning states beyond a fade.
- No parallax, zoom-ins or camera shake.
- No more than two easing curves per scene.
- No looping decoration that competes with text.

## 8. Verify before saying you're done

1. Run `npm run lint`. One existing warning, about `spring` in `motion.ts`, is expected.
2. Run `npx remotion still` for the first, middle and last frame of every scene and read the PNGs. Save them outside the project or in `out/`.
3. Check each still for text overflow, text outside the safe area, wrong fonts or colors, and overlapping elements.
4. Render a low-quality preview (`npx remotion render <CompositionId> --scale=0.5 --crf=32`) and extract frames at each transition to check the crossfades.
5. Check that the total length and each scene boundary match the script.
6. If you touched shared code, confirm the existing videos are unchanged.
7. Report any rule you had to break, and why.
