---
name: hero-content-intake
description: Use during the content-gathering phase of a hero website — turn a person's unstructured material (CV, resume, LinkedIn export, freeform answers) into the typed content files that drive the site, asking targeted follow-ups and never fabricating facts.
---

# Hero Content Intake

Convert who someone is into typed data. The output of this skill is populated `content/*.ts`
files conforming to the interfaces in `content/types.ts` (see the `hero-site-method` skill).

## Inputs you accept

Any of: a pasted CV/resume, a LinkedIn export or profile text, a personal bio, a list of
projects/publications, or just answers to questions. Take what they give; ask for the rest.

## Process

1. **Identify the persona first** (Professional, Academic, Creative, Founder, Job-seeker). The
   persona determines which collections exist — see `hero-site-method/presets/`.
2. **Extract greedily, then verify.** Pull every fact you can into the typed shapes:
   - `site.ts`: name, credentials, role, company, location, a short bio, a long bio, contact
     (email, links), and headline stats.
   - The persona's collections: e.g. `publications`, `patents`, `projects`, `talks`, `awards`,
     `experience`, `education`.
3. **Ask targeted follow-ups for gaps** — specific questions ("What year was the X award?"),
   never broad ones. Batch them so the person answers in one pass.
4. **Tag items** with any faceting dimension the persona uses (e.g. expertise areas, project
   tags) so the filter chips work. Items that fit no facet get an empty tag array (show under "All").

## Hard rules

- **Never fabricate.** No invented dates, employers, links, DOIs, or numbers. If you cannot
  derive a value, leave the field optional/TBD and render an explicit placeholder.
- **Surface every TBD** before deploy in a short checklist for the person to confirm.
- **Credential headlines over misleading counts.** When an exact count understates magnitude
  (e.g. 15 patent families = 100+ filings), offer a literal headline stat (`"100+"`) for
  `site.ts` instead of a computed number that reads as small. Confirm the number with the person.
- **Watch for name changes** (maiden names, rebrands) in older items — keep authorship accurate.
- **Normalize dates** to absolute values; convert "last year" etc. to a real year.

## Output

When intake is complete, summarize: which collections were populated, counts, and the TBD list
awaiting confirmation. Then hand off to the scaffold + design phases.
