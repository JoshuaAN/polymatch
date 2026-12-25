# Development progress

## Project foundation

- Initialized the Next.js App Router with strict TypeScript and Tailwind CSS.
- Added TanStack Table and Apache ECharts as dependencies for future features.
- Established source directories, development scripts and planning documents.
- Built the [Teams directory](screenshots/teams.png) at / and /teams using 30 local sample records. Team name and number search, sorting and pagination run in the browser. District and state are available as filters only. Global ranks remain stable while filtering.
- Team rows open /teams/[number]. Team numbers and names highlight on hover or keyboard focus. No provider or backend changes were made.

- Built the [Events directory](screenshots/events.png) at /events with 30 sample events across three pages, live name, code and location search, sortable columns and local row previews. Codes remain searchable and are hidden from the table and previews.

- Built 30 static team profiles. [Team 254](screenshots/team-254.png) includes all 37 matches in the design, with a 33–4–0 record. Other profiles use illustrative trends and partial match schedules. Verified keyboard chart selection, match counts, event preview and desktop and mobile navigation.

- Updated all team profiles with the redesigned header and a breadcrumb back to the Teams directory.

- Added [global search](screenshots/global-search.png) to the shared navigation. Removed the Teams and Events search fields. Team results open profiles and event results open sample previews. Directory actions apply a removable filter.

## Next milestone

Review the directories against the [design direction](design-direction.md) before expanding to other views.
