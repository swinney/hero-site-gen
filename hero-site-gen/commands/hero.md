---
description: Build a personal "hero" website end-to-end — gather content, pick sections, choose a look, build, and deploy.
argument-hint: "[optional: paste a CV/bio or describe the person]"
---

# /hero

Guide the person through building their hero website. Drive the **six phases in order**, pausing
for their input at each decision point. Lean on the bundled skills — `hero-site-method` (architecture),
`hero-content-intake` (data), `hero-design-system` (look) — and the persona presets in
`hero-site-method/presets/`.

Optional context from the user: $ARGUMENTS

## Phase 0 — Setup check

Confirm the environment before building. Check and report each; for anything missing, give the
exact fix command and point at the README:

- `node --version` (>= 20) and `npm`
- `git --version`; `gh auth status` (a GitHub account, authenticated)
- A **GUI browser** is available (required for the design selector)
- Recommended Claude plugins/MCP present (soft — degrade gracefully, state the reduction):
  - `superpowers:brainstorming` (discovery), `frontend-design` (distinctive looks),
    the `vercel` plugin (deploy), Context7 MCP (current framework docs)
- Note (don't block on) accounts needed later: **Vercel** (hosting), **Hover** (domain)

Do not proceed half-equipped. If a hard prerequisite is missing, stop and link the README.

## Phase 1 — Discovery

Use `superpowers:brainstorming` (or a brainstorming-style conversation if absent). Establish:
the **one primary goal** of the site, who the audience is, and **which persona preset** fits
(Professional / Academic / Creative / Founder / Job-seeker — see `presets/_model.md`). Confirm the
persona before gathering content.

## Phase 2 — Content intake

Invoke the `hero-content-intake` skill. Gather their material (paste CV/LinkedIn/bio), extract into
the persona's typed `content/*.ts` files, ask batched follow-ups for gaps, and keep a TBD list.
Never fabricate.

## Phase 3 — Section selection

Propose the persona preset's recommended sections as the starting point. Let them add/remove. The
final set determines which content files + routes + components get generated.

## Phase 4 — Scaffold + design direction

1. Generate a **minimal multi-theme scaffold** per `hero-site-method` (enough to render their real
   hero + one sample section), wiring in the content from Phase 2.
2. Run the design selector: `/hero-design` (3 parallel `design-variant` agents → live browser
   selector → write-back to `content/theme.ts`). Lock the chosen theme.

## Phase 5 — Build

Complete the full site for all selected sections per `hero-site-method`: components, client-side
filtering for large collections, SEO (metadata, JSON-LD, sitemap, robots), and email obfuscation.
Then **verify**: run `npm run build` and `npm run test` and show the output. Resolve the TBD list.

## Phase 6 — Deploy

Run `/hero-deploy` to ship to Vercel and connect a Hover domain (including the two known gotchas).

Keep the person oriented: at the start of each phase, say what's happening and what you need from them.
