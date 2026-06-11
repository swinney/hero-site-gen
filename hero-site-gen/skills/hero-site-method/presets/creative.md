# Preset: Creative / Designer / Photographer  (EXPERIMENTAL)

For a designer, photographer, artist, or other visual creative whose work is shown, not listed.

## Sections
hero · work grid · selected projects (case studies) · about · services (optional) · contact

## Content collections (populate via intake)
- `site.ts` — name, discipline, short tagline, longer about, contact + social
- `projects.ts` — `{ title, year?, role?, tags[], cover, images?[], description?, url? }`
- `services.ts` (optional) — `{ name, description }`
- `types.ts` — project `tags` (medium/discipline)

## Headline stats
optional / often omitted — let the work speak. If used: years, clients, selected-in (count).

## Default design brief (seeds variant #1)
Visual-first / minimal chrome: big imagery, edge-to-edge or generous grid, restrained type so the
work dominates, tasteful motion on hover. The UI gets out of the way.

## Notes
This is the most image-heavy persona — plan for `next/image`, aspect-ratio-stable grids, and
lightbox/detail routes per project. Filtering by tag is nice-to-have, not central.
