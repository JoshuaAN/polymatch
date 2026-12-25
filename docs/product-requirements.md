# Product requirements

## Scope under consideration

The goal is to help FRC teams interpret performance and prepare for competition. Statbotics and Match13 are references. Priorities and release criteria remain open.

| Capability | Question to answer | Decision needed |
| --- | --- | --- |
| Team statistics | How consistently does a team perform? | Metrics and minimum sample size |
| Global rankings | How does a team compare with its peers? | Eligibility, rating method and ties |
| Event analysis | How is the field performing at this event? | Live coverage and refresh frequency |
| Match predictions | How likely is each alliance to win? | Model, tie handling and evaluation |
| Historical performance | How has a team changed across seasons? | Comparable metrics and years covered |
| Scouting tools | What did our scouts observe? | Capture workflow, ownership and sharing |

## First planning session

Choose a primary user, one competition decision to support, and a target season. Define how to tell whether that user can make the decision successfully. Agree on a first release and explicitly defer the remaining capabilities.

## Global search

Search teams by name or number and events by name, code or location from the shared navigation. Show grouped results as the user types. Support Command+K and Ctrl+K. From either directory, allow applying the query to its table and clearing it independently of district and state filters.

## Individual event navigation

Each event has three selectable tabs for Matches, Rankings and Charts.

The event Matches tab shows each alliance’s predicted win percentage alongside a proportional bar. Keep pre-match forecasts separate from final scores.

## Team profile

Keep upcoming matches on the event schedule only. Stack played matches by event, newest event first, below the team statistics. Include both alliances, final scores and the team’s result. Omit the historical performance section.

Use the event schedule’s red and blue win percentages and proportional bars for completed team matches. Keep the pre-match prediction separate from the outcome.

## Teams directory pagination

Show ten teams per page. Place the visible range, total, Previous, numbered pages and Next at the bottom right. Highlight the current page and disable navigation beyond the first or last page.

Events combines week, country, state or province, and district with global search. Country limits the state options. Clear filters preserves search. The illustrative 2025 snapshot uses its own start dates with [FIRST week numbering](https://frc-events.firstinspires.org/2025/Events/EventList?filter=week2) and a separate Championship option. District membership is sample metadata, independent of host location.
