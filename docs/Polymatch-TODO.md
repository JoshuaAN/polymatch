# Polymatch UI redesign

Implement these changes in the existing FRC analytics app. Start with Teams, then reuse the same components on team detail and search. The goal is for a scout to find a team by number, compare EPA, and understand a match result at a glance.

## How to work and report progress

- [x] Read repository instructions, locate shared styles and components, and run the app. Capture Teams, Orbit and open search before editing. Use existing Figma components and Impeccable guidance where available.
- [x] Announce the first change. After each phase, show a screenshot or preview, describe what changed, list checks run and flag blockers. Check off verified tasks in this file as you go. Continue through all phases.
- [x] Preserve routes, calculations, filters, sort order, pagination and keyboard behavior. Keep sample data clearly labeled. Treat the sizes below as starting points in CSS pixels.

## P0 · Give the data visual priority

- [x] Keep the lowercase polymatch wordmark and navy identity. With just Teams and Events, replace the mostly empty left rail with a compact 56–64 px top bar. Include active navigation, search, season and sample status. On narrow screens keep search within one tap.
- [x] Use the existing sans serif for names, headings and labels. Use tabular numerals for scores and metrics. Reserve monospace for short identifiers. Try 30 px page titles, 18 px section headings, 14–15 px rows and 12–13 px labels.
- [x] Define shared theme tokens for ink, muted text, borders, surfaces, focus and spacing. Use white tables, thin pale row separators and quiet headers. Use a 4/8 px spacing scale and 6–8 px control corners. Avoid individual cards around each metric.
- [x] Keep red and blue meaningful in match views. Use text and weight to indicate results and selected teams so alliance colors never have to explain a win or loss.

**Check** — At 1440 × 900 the navigation, filters, ten ranking rows and pagination fit without scrolling. The team identity and sorted metric stand out first.

## P1 · Make Teams faster to scan

- [x] Rename the heading “Team rankings” and show the filtered count. Group district and state controls in one compact toolbar above the table. Show Clear filters only when a filter is active.
- [x] Narrow the rank column. Pair the linked team number with its name in aligned columns, as the search results already do. Give names flexible width and allow long names to wrap.
- [x] Right-align numeric headers and values. Emphasize EPA when sorted by EPA, use consistent decimal precision, and show sort direction visually and with aria-sort. Keep rank semantics explicit when filters apply.
- [x] Aim for 44–48 px rows. Add subtle hover and visible keyboard focus. Keep headers visible on long lists and align pagination with the table edges.

**Check** — Find 1678 Citrus Circuits, compare its EPA with 1690 Orbit, filter and clear, then change pages and open a team by keyboard.

## P1 · Make team detail tell a clear story

- [x] Lead with “1690 · Orbit”. Keep season visible. Group global rank, EPA, record and matches in a compact summary on the same grid. Show the EPA change with its baseline, for example “+2.4 since season start” only if that baseline is confirmed.
- [x] Remove the dense vertical grid from EPA by match. Keep faint horizontal guides, sparse match ticks and a clear endpoint. Show markers on hover or focus. Provide accessible values and keep tooltips inside the plot area.
- [x] Replace redundant chart subtitles with one accurate coverage note. Verify why the header shows 41 matches while the chart ends at M40. Distinguish sampling from missing data.
- [x] Align the scoring breakdown with the chart. Use Phase, Current, Start and Change. Give Total EPA a stronger divider and retain signed changes. Stack the chart above the breakdown on small screens.
- [x] Group each alliance’s three numbers together. Bold and outline the viewed team instead of using mint fill. Label the probability bar “Predicted win %” if it is a prediction. Separate it from the final score, bold the winning score and keep explicit Win, Loss or Tie text.
- [x] Investigate the sample fixture. Orbit shows 39–2–0 overall but 0–3–0 at Midwest Regional. Verify scope and source before changing anything. If inconsistent, report it separately and avoid hard-coded corrections.

**Check** — On Q10 a reader can tell that red had 71% predicted odds, blue won 127 to 121, and 1690 lost. Verify the equivalent layout when the viewed team is blue.

## P2 · Polish search

- [x] Preserve grouped Teams and Events results. Use a responsive dialog up to 600 px wide with 16 px minimum viewport margins, restrained shadow, rounded corners and a clear selected row.
- [x] Support team number, team name and event queries. Show meaningful empty, loading and error states. Label any default suggestions accurately.
- [x] Focus the input on open, keep focus inside, support arrow keys and Enter, close on Escape and restore focus to the trigger. If adding Cmd/Ctrl+K, display the shortcut and check for conflicts.

**Check** — Search for 1690, Orbit and an event. Try a nonexistent query. Repeat with keyboard only and with the mobile keyboard visible.

## Release checks

- [x] Compare before and after at 1440, 1024 and 390 px wide. On phones prioritize rank, team and EPA. Keep other metrics accessible through a labeled scrollable table or expandable row. Prevent page-wide horizontal scrolling.
- [x] Check 200% zoom, visible focus, 4.5:1 normal text contrast and 3:1 control contrast. Test long names, missing metrics, ties and empty filter results.
- [x] Run the repository’s lint, type checks, tests and production build where available. Report exact results, changed files, before/after screenshots and any unresolved data questions. Leave unverified items unchecked.
