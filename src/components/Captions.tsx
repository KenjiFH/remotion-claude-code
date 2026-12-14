import { serializeSrt } from "@remotion/captions";
import { Artifact, Sequence, useCurrentFrame } from "remotion";
import { FPS, SCENES } from "../motion";
import { LAYOUT, TYPE, color } from "../theme";

/** The narration, verbatim. `at` and `until` are frames relative to the scene. */
const NARRATION: {
  scene: keyof typeof SCENES;
  at: number;
  until: number;
  text: string;
}[] = [
  { scene: "title", at: 18, until: 80, text: "Plan, delegate, check, own." },
  {
    scene: "title",
    at: 80,
    until: 178,
    text: "That's how the engineers we interviewed describe working with AI.",
  },
  { scene: "title", at: 178, until: 234, text: "Here's what they told us." },

  {
    scene: "practice",
    at: 24,
    until: 80,
    text: "Many hand most code writing to AI",
  },
  {
    scene: "practice",
    at: 80,
    until: 150,
    text: "and keep the planning, checking and decisions.",
  },
  {
    scene: "practice",
    at: 150,
    until: 294,
    text: "How much varies, from almost no code by hand to mostly suggestions.",
  },

  { scene: "plan", at: 4, until: 40, text: "Step one: plan." },
  {
    scene: "plan",
    at: 40,
    until: 132,
    text: "AI needs a clear problem and clear requirements,",
  },
  {
    scene: "plan",
    at: 132,
    until: 234,
    text: "so engineers plan more up front.",
  },

  { scene: "delegate", at: 4, until: 44, text: "Step two: delegate." },
  {
    scene: "delegate",
    at: 44,
    until: 162,
    text: "Engineers hand tasks to agents, sometimes several at once,",
  },
  {
    scene: "delegate",
    at: 162,
    until: 294,
    text: "and write instruction files so agents repeat fewer mistakes.",
  },

  { scene: "check", at: 4, until: 44, text: "Step three: check." },
  {
    scene: "check",
    at: 44,
    until: 130,
    text: "AI output can look right and be wrong:",
  },
  {
    scene: "check",
    at: 130,
    until: 248,
    text: "one AI-built cache took forty seconds to start instead of five milliseconds.",
  },
  {
    scene: "check",
    at: 248,
    until: 414,
    text: "Engineers test against a baseline and review the code.",
  },

  { scene: "own", at: 4, until: 48, text: "Step four: own." },
  {
    scene: "own",
    at: 48,
    until: 134,
    text: "The engineer stays responsible for what ships.",
  },
  {
    scene: "own",
    at: 134,
    until: 294,
    text: "One says you need to be able to rebuild it without the AI.",
  },

  {
    scene: "students",
    at: 6,
    until: 102,
    text: "For students, typing speed and syntax matter less.",
  },
  {
    scene: "students",
    at: 102,
    until: 234,
    text: "Fundamentals matter more, because they're how you catch AI's mistakes.",
  },

  { scene: "disagree", at: 6, until: 50, text: "Not everyone agrees." },
  {
    scene: "disagree",
    at: 50,
    until: 132,
    text: "On review, one says less, another says more.",
  },
  {
    scene: "disagree",
    at: 132,
    until: 200,
    text: "On jobs, one expects AI to take them;",
  },
  {
    scene: "disagree",
    at: 200,
    until: 294,
    text: "another says the job shifts.",
  },

  { scene: "practiceLoop", at: 4, until: 52, text: "So practice the loop." },
  {
    scene: "practiceLoop",
    at: 52,
    until: 138,
    text: "Build small projects you can explain end to end,",
  },
  {
    scene: "practiceLoop",
    at: 138,
    until: 198,
    text: "try AI on tasks you know,",
  },
  { scene: "practiceLoop", at: 198, until: 272, text: "and stay flexible." },
];

const toMs = (frame: number) => Math.round((frame / FPS) * 1000);

/** Writes the same captions as a sidecar .srt next to the rendered video. */
const SrtFile = () =>
  useCurrentFrame() === 0 ? (
    <Artifact
      filename="captions.srt"
      content={serializeSrt({
        lines: NARRATION.map(({ scene, at, until, text }) => [
          {
            text,
            startMs: toMs(SCENES[scene].from + at),
            endMs: toMs(SCENES[scene].from + until),
            timestampMs: null,
            confidence: null,
          },
        ]),
      })}
    />
  ) : null;

/** Burned-in captions centered at the bottom of the frame, like YouTube captions. They cut in and out, with no fades. */
export const Captions = () => (
  <>
    <SrtFile />
    {NARRATION.map(({ scene, at, until, text }) => (
      <Sequence
        key={`${scene}-${at}`}
        name={`Caption: ${text}`}
        layout="none"
        from={SCENES[scene].from + at}
        durationInFrames={until - at}
      >
        <div
          style={{
            ...TYPE.caption,
            position: "absolute",
            left: 0,
            right: 0,
            bottom: LAYOUT.captions.bottom,
            width: LAYOUT.captions.width,
            margin: "0 auto",
            textAlign: "center",
            color: color.ink,
            textWrap: "balance",
          }}
        >
          {text}
        </div>
      </Sequence>
    ))}
  </>
);
