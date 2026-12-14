# Terminal

A terminal pane where human commands type in and agent lines stream silently in light purple.

**Props:** `{ prompt="$", commands: {text, author, output?}[], cwd? }`

**Rules**
- Human commands type at 14 cps with seeded jitter and a key tick.
- AI or agent commands stream in `ai` with no sound.
- Output appears instantly in `ink-muted`.

**The consumer provides:** the commands, each tagged with an `author`, and a seed for the typing jitter.
