# ChartLine

A line chart where the light-purple series is used only for AI output.

**Rules**
- `brand` for the primary series, `ai` only when the series *is* AI output, `ink-muted` for comparisons.
- Tell series apart by dash as well as color (dashed = suggested by model, solid = kept after review).
- Direct labels, no legend, no gridlines beyond the baseline.
