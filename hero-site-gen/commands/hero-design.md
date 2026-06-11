---
description: Generate distinct look-and-feel options and choose one in a live browser preview. Re-run anytime to regenerate.
argument-hint: "[--regenerate \"feedback, e.g. more colorful, less corporate\"] [--count N]"
---

# /hero-design

Produce the site's look using the `hero-design-system` skill. Requires a minimal scaffold rendering
the person's real content to already exist (run from `/hero` phase 4, or standalone in a generated project).

Arguments: $ARGUMENTS  (e.g. `--regenerate "warmer, more editorial"`, `--count 3`)

## Steps

1. **Generate variants.** Spawn **3 parallel `design-variant` subagents** by default (honor `--count N`),
   each with a divergent brief. Seed one brief from the persona's default design brief in
   `hero-site-method/presets/`. If `--regenerate "<feedback>"` is given, append the feedback to every
   brief and produce a fresh set. Each agent uses the `frontend-design` skill when available and returns
   a complete theme object (palette + fonts + treatments) — no placeholders.

2. **Wire them into the scaffold** as a `themes[]` array the app can switch between via CSS-variable
   swap (instant, no rebuild). Ensure the dev-only theme switcher UI and the
   `app/api/choose-theme/route.ts` write-back route are present (templates in `hero-site-method/templates/`).

3. **Open the selector.** Start the dev server (`npm run dev`) in the background and open the selector
   URL in the person's browser. They flip between variants on their real content and click **Choose**.

4. **Lock the choice.** The Choose click POSTs to `/api/choose-theme`, which writes the selected theme
   to `content/theme.ts`. Watch that file; once written, confirm the pick and continue.

## Fallback (no GUI / sandbox blocks localhost or filesystem write-back)

Render each variant to a screenshot, present them, and ask which the person picks; then write
`content/theme.ts` from the chosen theme manually. State clearly that the fallback is in use.

If none of the options land, suggest `/hero-design --regenerate "<what to change>"`.
