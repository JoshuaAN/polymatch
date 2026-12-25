# Design direction

The [Polymatch Teams frame](https://www.figma.com/design/5NPUUb0yWeMwTozrrEXeJ5?node-id=11-3) sets the desktop direction. Use compact rows, aligned numeric columns and a fixed-width navigation rail. On narrow screens, allow horizontal scrolling inside the table.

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

Keep Teams and Events in the sidebar. Use neutral match guidance and show team focus separately from alliance color. Pair chart traces with distinct markers, line styles and exact scores. Keep global team ranks visible when filtering. Label the last successful event update and retain the previous data with a retry action on failure.

The sample match probabilities exclude ties. The prototype follows the event’s supplied order for equal ranking scores. Production model assumptions and provider rules remain open.

## Team detail

Follow the [Team 254 frame](https://www.figma.com/design/5NPUUb0yWeMwTozrrEXeJ5?node-id=11-5). Keep Teams active in the sidebar. Sample EPA every second match and allow pointer, touch and keyboard selection. Highlight the selected team in mint independently of alliance color. Stack events newest first and keep wide match tables horizontally scrollable.

Use the [team header](https://www.figma.com/design/5NPUUb0yWeMwTozrrEXeJ5?node-id=11-26) with a Teams breadcrumb, team number and prominent name. Align the four statistics to the right without dividers, keeping EPA blue. Stack the statistics below the name on narrow screens.

## Global search

Place the [search trigger](https://www.figma.com/design/5NPUUb0yWeMwTozrrEXeJ5?node-id=41-38) beneath the desktop wordmark and use a search icon in mobile navigation. Keep team and event results grouped. Use the arrow keys to move between results, Enter to select and Escape to dismiss.
