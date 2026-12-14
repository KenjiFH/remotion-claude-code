# ProgressTracker

A commit graph of square nodes showing which chapter the viewer is in.

**Props:** `{ chapters, current }`

**Rules**
- Done nodes filled `brand`, the current one outlined `ai`, future ones outlined `ink-muted`.
- Sits at the fixed top-right anchor, on the chapter label's baseline.
- On a chapter change, the current node fills husky over 10f using merge easing, matching the merge event.
