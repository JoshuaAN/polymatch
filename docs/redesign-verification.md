# Polymatch redesign verification

Each comparison shows the earlier site on the left and the production build on the right. The screenshots use the same sample records at each width. A shorter page leaves blank space at the bottom of its comparison.

| View | 1440 px | 1024 px | 390 px |
| --- | --- | --- | --- |
| Teams | [Compare](screenshots/redesign/comparison-teams-1440.png) | [Compare](screenshots/redesign/comparison-teams-1024.png) | [Compare](screenshots/redesign/comparison-teams-390.png) |
| Orbit | [Compare](screenshots/redesign/comparison-orbit-1440.png) | [Compare](screenshots/redesign/comparison-orbit-1024.png) | [Compare](screenshots/redesign/comparison-orbit-390.png) |
| Search | [Compare](screenshots/redesign/comparison-search-1440.png) | [Compare](screenshots/redesign/comparison-search-1024.png) | [Compare](screenshots/redesign/comparison-search-390.png) |

[Shared styles checkpoint](screenshots/redesign/p0-teams-1440.png) · [iPhone Safari with keyboard](screenshots/redesign/ios-keyboard.png) · [Checklist](Polymatch-TODO.md)

## Release results

- `npm run check` passed. ESLint ran with zero allowed warnings. Next type generation and strict TypeScript passed.
- `node --test tests/team-display.test.mjs` passed 4 tests, with 0 failures and 0 skips. Node 25.2.1 logged a nonfatal module-type warning when loading TypeScript. The repository has no npm test script.
- `npm run build` passed with 66 static pages generated. `git diff --check` passed.
- Chrome verified Teams filtering, empty results, clearing, sorting with aria-sort, page changes and opening teams by keyboard. At 1440 × 900 ten teams and pagination fit in one viewport. Global #2 retained its rank under the California filter. A synthetic long name wrapped without widening the page.
- Checked the team and event directories, Orbit and Bay Regional at 320, 390, 720, 1024 and 1440 px. No page-wide horizontal overflow. Checked 200% CSS zoom at 1440 px and the equivalent 720 × 450 layout. Verified visible table focus, the chart slider and tooltip bounds, match previews, all five Bay schedule ranges, three ranking pages, chart tabs, and completed and upcoming states.
- axe-core’s color-contrast rule reported zero violations on Teams, Orbit, Events, Bay Regional Matches and open search. Measured contrast ratios include 5.14:1 for muted text on a highlighted row, 3.34:1 for control outlines against the page, 4.22:1 for the search border against its fill and 5.85:1 for the focus outline on white. These checks are not a comprehensive accessibility audit.
- Verified grouped results, keyboard-only navigation, Tab containment, Escape, focus return, shortcuts, directory filtering and empty results. A delayed and interrupted local chunk request exercised loading, failure and retry in development. The shortcuts predate the redesign and remain functional without visible key hints.
- The iPhone 16 simulator running iOS 18.3 Safari verified the software keyboard and searches for 1690, Orbit, Bay Regional and a nonexistent term. The temporary XCUITest succeeded. Xcode warned that its result bundle could not be saved. The screenshots were captured independently.
- Used the existing Figma frames for reference and Impeccable guidance. Figma library search returned no matching published components. Reused the project’s components. No Figma edits, backend edits, data updates or dependency changes.

## Orbit fixture discrepancy

The 2025 directory fixture in `src/features/teams/sample.ts` gives Orbit 39 wins, 2 losses and 0 ties. The independent Midwest sample in `src/features/teams/played.ts` lists losses in Q04, Q10 and Q15. A partial schedule can explain fewer matches but cannot explain three losses within a two-loss season. Neither sample establishes the authoritative record. Both were retained. The profile warns when the supplied results exceed the season totals.

The season baseline in `src/features/teams/trends.ts` is 58.8 EPA. Current EPA is 61.2, a change of +2.4. The 20 even-numbered samples cover M2 through M40 of 41. No M41 value was inferred. In Q10 the forecast favored red at 71%. Red scored 121 and blue won with 127. Orbit lost and Team 3476 won.

## Files changed for the redesign

- Shared layout and controls — `src/app/globals.css`, `src/components/directory-shell.tsx`, `src/components/directory-row.tsx`, `src/components/pagination.tsx`, `src/components/final-score.tsx`.
- Teams — `src/features/teams/directory.tsx`, `format.ts`, `profile.css`, `profile.tsx`, `trend.tsx`.
- Search — `src/features/search/global-search.tsx` and `index-data.ts`.
- Events — `src/features/events/directory.tsx`, `event-view.tsx` and `src/app/events/[code]/page.tsx` for shared navigation, links, score emphasis and sample status.
- Verification and documentation — `tests/team-display.test.mjs`, `docs/Polymatch-TODO.md`, `docs/design-direction.md`, `docs/progress.md`, `docs/redesign-verification.md`, `docs/screenshots/redesign/` and the original Downloads checklist.
