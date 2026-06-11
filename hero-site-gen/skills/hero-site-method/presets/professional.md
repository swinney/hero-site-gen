# Preset: Professional  (VALIDATED REFERENCE)

For a credentialed professional / executive with a substantial body of work too large for a
resume. This is the validated reference preset — matches the proven reference build.

## Sections
hero · areas of expertise · publications · patents · talks/speaking · awards · experience · education · contact

## Content collections (populate via intake)
- `site.ts` — name + credentials, role, company, location, short bio, long bio, contact, stats
- `publications.ts` — `{ title, authors[], venue, year?, areas[], doi?, url? }`
- `patents.ts` — patent **families**: `{ title, inventors?, assignee?, year?, areas[], members: {number, year?}[] }`
- `talks.ts` — `{ title, event, location?, date, videoUrl?, description?, featured? }`
- `awards.ts` — `{ title, org?, year? }`
- `experience.ts` — career timeline + `education[]`
- `types.ts` — a closed `AREAS` enum (the expertise facets) powering filter chips

## Headline stats
patents (literal headline, e.g. "100+"), publications (derived count), talks (count), years (literal)

## Default design brief (seeds variant #1)
Editorial / warm / credible: display serif, paper + a single warm accent (terracotta), subtle
grain, generous whitespace, mono for small uppercase eyebrows and index numbers. Senior, trustworthy,
print-inspired — never startup-generic.

## Notes
Large collections (publications, patents) get client-side search + facet chips + sort, with a
"listed" sort preserving curated order. Home page shows a few hand-picked featured items per section.
