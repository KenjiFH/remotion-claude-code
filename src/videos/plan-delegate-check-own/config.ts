import { timeline, type Command, type VideoConfig } from "../../video";

/** Scene lengths in seconds, from the timing table in the script. */
const SCENES = timeline({
  title: 8,
  practice: 10,
  plan: 8,
  delegate: 10,
  check: 14,
  own: 10,
  students: 8,
  disagree: 10,
  practiceLoop: 12,
});
type SceneKey = keyof typeof SCENES;

/** Every typed line and the scene frame it starts on. Drives both the picture and the key ticks. */
export const COMMANDS = {
  title: { text: "cat TITLE.md", start: 6 },
  practice: { text: "cat CODEOWNERS", start: 12 },
  delegate: { text: 'agent run "add date filter"', start: 45 },
  own: { text: "Could you rebuild this without the AI?", start: 135 },
  students: { text: "git diff SKILLS.md", start: 8 },
  disagree: { text: "git merge both-views", start: 0 },
  practiceLoop: {
    text: 'git commit -am "practice the loop" && git push',
    start: 245,
  },
} as const satisfies Partial<Record<SceneKey, Command>>;

export const VIDEO: VideoConfig<SceneKey> = {
  scenes: SCENES,
  title: "ai-workflow",
  tabs: ["PLAN.md", "terminal", "diff", "PR #42"],
  steps: [
    { label: "plan", scene: "plan" },
    { label: "delegate", scene: "delegate" },
    { label: "check", scene: "check" },
    { label: "own", scene: "own" },
  ],
  stepsAt: 60,
  frames: {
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
  },
  commands: COMMANDS,
  /** The narration, verbatim. */
  narration: [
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
  ],
  cues: [
    // Tab switches
    { scene: "plan", at: 0, cue: "key" },
    { scene: "delegate", at: 0, cue: "key" },
    { scene: "check", at: 0, cue: "key" },
    // CI rows pass, then the benchmark fails
    { scene: "check", at: 55, cue: "key" },
    { scene: "check", at: 61, cue: "key" },
    { scene: "check", at: 67, cue: "key" },
    { scene: "check", at: 135, cue: "error" },
    // Button press, then the merge fill
    { scene: "own", at: 0, cue: "key" },
    { scene: "own", at: 110, cue: "key" },
    { scene: "own", at: 116, cue: "merge" },
    // Removed lines
    { scene: "students", at: 40, cue: "backspace" },
    { scene: "students", at: 46, cue: "backspace" },
    { scene: "disagree", at: 25, cue: "error" },
    // Checklist ticks, then the push lands
    { scene: "practiceLoop", at: 0, cue: "key" },
    { scene: "practiceLoop", at: 135, cue: "key" },
    { scene: "practiceLoop", at: 195, cue: "key" },
    { scene: "practiceLoop", at: 238, cue: "key" },
    { scene: "practiceLoop", at: 272, cue: "merge" },
  ],
  /**
   * "Fifth Avenue Stroll", from Apple's iMovie library. It ends on its own at about 88 s.
   * The track measures -16 LUFS. 0.32 puts it near -26, level with the sound effects.
   * Once a voiceover is in, use 0.18 (about -31): the design system's 15 dB under the voice.
   */
  music: { src: "music/mus_fifth-avenue-stroll_01.wav", level: 0.32 },
};
