import type { SCENES } from "./motion";

export type Command = { text: string; start: number };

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
} as const satisfies Partial<Record<keyof typeof SCENES, Command>>;
