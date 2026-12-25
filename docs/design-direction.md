# Design direction

The [Polymatch Teams frame](https://www.figma.com/design/5NPUUb0yWeMwTozrrEXeJ5?node-id=11-3) is the earlier reference. The [redesign checklist](Polymatch-TODO.md) supersedes the sidebar and grid treatment. Use a 60 px navy bar, a centered content area up to 1280 px wide and white tables. Use Inter with tabular figures for statistics and IBM Plex Mono for identifiers. Show rank, team number, name and EPA before other scoring columns. Keep scrolling inside the labeled table on narrow screens.

## Questions for review

- Where will the primary user work, and what devices and connectivity can they rely on?
- Which comparisons must they make quickly? Which details require deeper analysis?
- How should users distinguish official outcomes, estimates and scouting observations?
- What accessibility needs and terminology should guide the design?
- Which aspects of Statbotics and Match13 help users complete that workflow, and where do users struggle?

Record the agreed principles, supporting evidence and unresolved tradeoffs here before starting interface work.

## App name

Use **polymatch** in lowercase for the product name and wordmark.

## Desktop prototype choices

Keep Teams and Events in the top navigation. Use neutral match guidance and show team focus separately from alliance color. Pair chart traces with distinct markers, line styles and exact scores. Keep global team ranks visible when filtering. Label the last successful event update and retain the previous data with a retry action on failure.

The sample match probabilities exclude ties. The prototype follows the event’s supplied order for equal ranking scores. Production model assumptions and provider rules remain open.

## Team detail

Follow the [Team 254 frame](https://www.figma.com/design/5NPUUb0yWeMwTozrrEXeJ5?node-id=11-5). Keep Teams active in the top navigation. Sample EPA every second match and allow pointer, touch and keyboard selection. Outline and bold the viewed team. Pair forecasts with a separate final score and a text outcome. Stack the event rows vertically on mobile, with both alliances side by side.

Lead with team number and name. Reserve the breadcrumb for desktop and keep the season visible at all widths. Align the four statistics to the right without dividers, keeping EPA blue. Stack the statistics below the name on narrow screens.

## Global search

Place the [search trigger](https://www.figma.com/design/5NPUUb0yWeMwTozrrEXeJ5?node-id=41-38) in the top bar and use a search icon in mobile navigation. Keep team and event results grouped. Use the arrow keys to move between results, Enter to select and Escape to dismiss.

## Individual event

Use the [Bay Regional reference](https://www.figma.com/design/5NPUUb0yWeMwTozrrEXeJ5?node-id=11-6) with Events active in the top navigation. Open the schedule on the range containing the next match. Provide direct range controls and a return to the next match. Match IDs open previews. Rankings preserve published order. Chart labels and score rows align by qualification, using circles for red and squares for blue.

### Teams proposals for review

[Editable options](https://www.figma.com/design/5NPUUb0yWeMwTozrrEXeJ5?node-id=1-15) explore A Timing sheet, B Matchday and C Pit wall. All show the existing sample rankings with 0–70 EPA bars and individually scaled trends over eight sampled observations. The Matchday comparison uses a shared axis. No direction has been selected.

### Approved Teams palette

Keep the original table, spacing and fonts. Use white surfaces and neutral text from Timing sheet with the original #0057BA accent for active navigation, the sorted column header and current page. The white navigation is shared across routes.

Use regular weight for all Teams row values, medium for headers, and semibold for the title and sorted header.

Team numbers inherit Inter and use near-black text with an underline on hover and keyboard focus.

Teams district and state menus open below the control when space permits. Use a white menu, blue checkmark for selection, pale blue highlight for focus and 44px touch targets.

Events and Teams share heading, count, surface, table and scrolling styles. Events keeps its status colors and global search. On narrow screens, show event and location first, then scroll for dates and status.

## Color theme

Follow the system preference until the user selects light or dark from the navigation. Persist the choice locally. Dark surfaces use charcoal with blue accents, lighter alliance colors and visible grid lines.

Team profiles use directory surfaces, heading weights, Inter match rows and neutral table headers. A neutral outline identifies the viewed team without implying alliance membership.

Team profiles lead with team number and name. Keep season context in the desktop navigation and beneath the heading on phones.

Team summary metrics pair each label with its value under the team name. Season EPA change appears with the chart.

Teams and Events use continuous scrolling with sticky column headings and a visible result count. This supersedes numbered directory pagination.

Cap both directory scroll regions at the header plus ten standard rows, with shorter lists shrinking to fit.

Event profiles lead with the event name and inline details. Tables use Inter, neutral rules and a highlight for the next match. Keep the three tabs and event-specific range navigation.

Use #f5f5f4 and #212327 for the shared light and dark navigation backgrounds.

Keep event tab footers free of explanatory text. Retain range controls and match actions.

Event Matches uses a continuous schedule up to ten rows high, initially centered on the next scheduled match. Open previews from match IDs and omit the Matches footer. Only Rankings retains range controls.

The navigation season picker replaces the sample label. Keep the selection per browser tab. The sample only covers 2025, so other years show an empty state with a return action.
