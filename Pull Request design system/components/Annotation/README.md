# Annotation

A drawn mark (underline, circle, arrow or bracket) that points at part of the code.

**Props:** `{ kind: "underline"|"circle"|"arrow"|"bracket", target, note? }`

**Rules**
- 4px stroke that draws on over 12f. Notes in 28px mono.
- White marks a human note. Light purple only when the model is pointing something out.
- At most 2 per scene.
