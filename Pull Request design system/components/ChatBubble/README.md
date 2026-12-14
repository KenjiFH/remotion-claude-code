# ChatBubble

A square, left-aligned message block for a prompt (human) or a reply (model).

**Props:** `{ author, text, label? }`

**Rules**
- Human bubbles: `surface` fill, `ink` text, label "you".
- AI bubbles: `surface-raised` fill with a 2px `ai` border, `ai` text, label "model".
- Both are square and left-aligned. Never use a left/right chat layout: authorship is shown by color and label, not by position.
