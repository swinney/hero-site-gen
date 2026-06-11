# Persona Presets — model

A preset is **data, not a code path**. Every persona uses the same build engine (content-as-data
+ the component model); a preset only changes two things:

1. **`sections`** — the recommended set of sections/collections to generate. The person can add or
   remove from this starting point during section selection.
2. **`designBrief`** — the default brief that seeds variant #1 in the design selector (the other
   variants stay divergent).

Each preset also notes the **content collections** (which `content/*.ts` files + interfaces the
intake skill should populate) and the **headline stats** that typically belong in the stat band.

Presets in this directory:
- `professional.md` — **validated reference** (matches the proven reference build).
- `academic.md`, `creative.md`, `founder.md`, `job-seeker.md` — reuse the same engine; **experimental** until validated end-to-end through the plugin.

Selection happens in `/hero` phase 1 (discovery). If unsure, ask the person what the site is
*for* and match: showcasing a body of professional work → Professional; research/teaching →
Academic; visual/portfolio work → Creative; a product or what they're building → Founder;
landing a role → Job-seeker.
