# Preset: Academic / Researcher  (EXPERIMENTAL)

For a researcher, professor, or scientist whose work is publications-, teaching-, and grant-centric.

## Sections
hero · research areas/interests · publications · teaching · grants/funding (optional) · CV download · contact

## Content collections (populate via intake)
- `site.ts` — name + credentials, title, institution, lab/group, short + long bio, contact (incl. Google Scholar, ORCID)
- `publications.ts` — `{ title, authors[], venue, year?, areas[], doi?, url? }` (citation-forward)
- `teaching.ts` — `{ course, institution, term, level?, description? }`
- `grants.ts` (optional) — `{ title, agency, amount?, role?, year? }`
- `experience.ts` — appointments + `education[]`
- `types.ts` — research `AREAS` enum

## Headline stats
publications (count), citations (literal, if provided), years active, h-index (optional, literal)

## Default design brief (seeds variant #1)
Clean / restrained / citation-forward: high legibility, a sober serif or humanist sans, lots of
whitespace, minimal color, dense-but-scannable publication lists. Authoritative, not flashy.

## Notes
Publications are the centerpiece — strong filtering by area/year and a clear citation format.
Emit `ScholarlyArticle` JSON-LD. Offer a downloadable CV (PDF) if provided.
