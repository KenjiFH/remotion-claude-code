# FlowNode

Square pipeline nodes joined by connectors, each tagged with an author and a state.

**Props:** `{ label, author, state: "idle"|"active"|"done"|"failed" }`

**Rules**
- Square nodes; human nodes are white-outlined, AI nodes light-purple-outlined.
- Connectors are 4px `border-strong` lines with square ends.
- Failed nodes show `▲` and shake once (8px, 9f, 1.5 cycles).
