# Development progress

## Project foundation

- Initialized the Next.js App Router with strict TypeScript and Tailwind CSS.
- Added TanStack Table and Apache ECharts as dependencies for future features.
- Established source directories, development scripts and planning documents.
- Built the [Teams directory](screenshots/teams.png) at / and /teams using 30 local sample records. Team name and number search, sorting and pagination run in the browser. District and state are available as filters only. Global ranks remain stable while filtering.
- Team rows open /teams/[number]. Team numbers and names highlight on hover or keyboard focus. No provider or backend changes were made.

- Built the [Events directory](screenshots/events.png) at /events with 30 sample events across three pages, live name, code and location search, sortable columns and links to event pages. Codes remain searchable and are hidden from the table.

- Built 30 static team profiles. [Team 254](screenshots/team-254.png) includes all 37 matches in the design, with a 33–4–0 record. Other profiles use illustrative trends and partial match schedules. Verified keyboard chart selection, match counts, event preview and desktop and mobile navigation.

- Updated all team profiles with the redesigned header and a breadcrumb back to the Teams directory.

- Added [global search](screenshots/global-search.png) to the shared navigation. Removed the Teams and Events search fields. Team results open profiles and event results open event pages. Directory actions apply a removable filter.

- Built /events/[code] for all 30 sample events. [Matches](screenshots/event-matches.png), [Rankings](screenshots/event-rankings.png) and [Charts](screenshots/event-charts.png) share the same event snapshot. Bay Regional uses the Figma schedule and standings. Remaining events use illustrative fixtures, including partial schedules from team profiles. No live updates or provider requests. Verified all Bay page ranges, chart rendering, preview dialogs, global navigation and [mobile charts](screenshots/event-charts-mobile.png).

## Scout-focused redesign

Completed the [implementation checklist](Polymatch-TODO.md) in sequence. The [release report](redesign-verification.md) includes side-by-side screenshots, checks, files changed and the unresolved Orbit record discrepancy. The screenshots in the foundation section document the earlier implementation.

## Next milestone

Reconcile the season and event fixtures before treating the sample values as one season dataset.

### Teams visual refinement — selection pending

- [x] Sync the desktop Figma rankings and pagination frames with the rendered site.
- [x] Audit with Impeccable. Preserve numeric alignment and mobile comparison. Clarify EPA, improve touch comfort and avoid relying on column tint.
- [x] Explore navigation, Geist, neutral surfaces, density, filters, numeric hierarchy, EPA bars, sample trends and pagination in three desktop and phone pairs. No authentic team avatars available locally.
- [x] Export [comparison](screenshots/refinement/all.png) and [baseline](screenshots/refinement/6.png).
- [ ] Select a direction and implement, preserving all controls and calculations.
- [ ] Verify hover, focus, selection, accessibility, contrast and tablet/phone layouts. Capture staged screenshots, compare and polish.

### Teams palette update

- [x] Apply the approved white and blue palette to Teams and the shared navigation. Preserve existing metrics and interactions.
- [x] Compare the [desktop render](screenshots/refinement/teams-1440.png) with Figma and review [tablet](screenshots/refinement/teams-1024.png) and [phone](screenshots/refinement/teams-390.png). Chrome rankings checks, npm run check and npm run build passed.

- [x] Match EPA values to the other scoring columns. Keep descending EPA as the default sort and highlight only the active header.

- [x] Lighten Teams typography and refresh responsive captures. Desktop and mobile visually reviewed.

- [x] Match team number links to the table font and darken them. Verified keyboard and mobile navigation.

- [x] Match team names and numbers to the other row values. Chrome confirmed Inter 400 at 390 and 1440 px.

- [x] Replace native Teams filters with Radix Select. Verified click, keyboard, Escape, reset and narrow-screen touch selection. See [district](screenshots/refinement/district.png) and [state](screenshots/refinement/state.png).

- [x] Match [Events](screenshots/refinement/events-1440.png) to Teams. Checked 320–1440 px, sorting, search, reset, pagination, event navigation and Teams filters. Check and build passed.

- [x] Add four Events filters with the shared Teams dropdown. Verified combined selections, search, pagination reset, empty results, mobile layout, Teams filters, check and build.

- [x] Add the shared theme switch and theme-aware ECharts. Verified persistence across reloads, mobile widths down to 320px, directory and detail pages, search, filters and live chart switching. Check and build passed. [Dark preview](screenshots/themes/night.png)

- [x] Match [team profiles](screenshots/refinement/profile-1440.png) to directory styling. Verified Team 254 at four widths, both themes, chart keyboard controls, 37 matches and event navigation. Check and build passed.

- [x] Remove the profile breadcrumb and place mobile season metadata beneath the team name. Verified at four widths.

- [x] Reflow profile summary below the title. Verified responsive layouts, both themes and interactions in a clean production build of the same source.

- [x] Replace directory pagination with continuous scrolling. Verified both lists through row 30, sticky headers, search, filtering and sorting at 320, 390 and 1440 px. Build and check passed in a clean copy.

- [x] Restore ten-row directory height while retaining continuous scrolling. Verified both directories at 1440, 390 and 320 px, including single-result searches.

- [x] Align event profiles with Teams and Events. Verified three tabs at 320, 390, 1024 and 1440 px, theme switching, range controls and preview. Lint, types and build passed in a clean copy.

- [x] Shade shared navigation and verify [both themes](screenshots/themes/navbar.png). Check and build passed.

- [x] Remove footer hints on Matches, Rankings and Charts. Check and production build passed.

- [x] Replace match ranges with scrolling. Verified all 45 Bay matches, sticky header, tab position, next-match navigation and previews on desktop and mobile. Check and build passed in a matching source copy.

- [x] Removed the Matches footer. Verified desktop and mobile scrolling, previews, check and build.

- [x] Add season picker across directories and profiles. Verified at 320–1440 px, including year changes, navigation, reload, return and clean-copy checks.
