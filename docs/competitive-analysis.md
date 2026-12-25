# Competitive analysis of FRC analytics and scouting

Research snapshot · December 24, 2026 · Product discovery · No design decisions approved

## Recommendation

Test **preparing for the next qualification match** as the first workflow. A strategy lead knows the match number, has a few minutes and needs to tell the drive team what to expect, which partner to talk to and what still needs checking. This is a narrower starting point than building another global leaderboard. It still exercises team history, event context, prediction and scouting together.

The strongest opportunity in this sample is to connect **what happened, what a model expects and what a scout saw** without blending their meanings. For example, two partners might have strong autonomous ratings but both prefer the same starting position. The actionable question is whether either robot has run a different route successfully. A higher combined rating cannot answer that. A recent observation with a match reference or video might.

This is a product hypothesis. None of the research establishes how often teams encounter that problem or whether they would switch tools.

## Evidence and limits

Reviewed public pages, first-party documentation and open-source repositories linked below. Inspected desktop Chrome captures at 1366 × 900 and narrow layouts at 560 × 870. Desktop samples included the Match13 home page, Statbotics team page, TBA event and RFORCE report. Narrow samples included both team rankings pages, the same event and the same report. Discarded 390-pixel captures as evidence of overflow because the browser appeared to crop them. The narrow views are proxies for mobile layout, not physical phone tests.

Statbotics returned a shell or loading state in the captures. Its populated analysis features below come from project documentation. Q-FRC Scouter was reviewed through its workflow documentation. No signed-in features, notifications, touch accuracy, offline recovery, venue latency or model accuracy were independently tested. A workflow missing from the sample may exist elsewhere in the product.

## Where each product fits

| Product | Natural starting point | Best-supported decision in this sample | Remaining question for a strategist |
| --- | --- | --- | --- |
| Statbotics | Season, team or event | Which teams contribute points, and in which phases? | Has the robot changed since those matches? |
| Match13 | Search, season rankings or scenario tools | How do teams compare under a particular lineup? | Which assumptions explain a surprising forecast? |
| The Blue Alliance (TBA) | Event, team or match | Who played, what happened and where is the replay? | What did each robot actually do? |
| RFORCE | Model report by season and week | How much trust should a forecast earn historically? | Does that evidence transfer to this event? |
| Q-FRC Scouter | Scheduled match and robot | How do observations reach the analysis spreadsheet? | Which entries are complete, verified and relevant now? |

## Platform reviews

### Statbotics

**Navigation and visual hierarchy.** The [team page](https://www.statbotics.io/team/254) showed a compact charcoal bar with Teams, Events, Matches, Misc and search. The [teams view](https://www.statbotics.io/teams) grouped analysis under a year selector and tabs for Insights, Breakdown, Bubble Chart and Figures. This keeps the season visible while changing the analysis. A newcomer has to know which chart answers a question. “Compare autonomous scoring” would communicate more than a chart type alone.

**Model and scouting.** The [project repository](https://github.com/avgupta456/statbotics) describes Expected Points Added (EPA), an Elo-derived estimate expressed in scoring units with component ratings. Sortable location-filtered tables support shortlisting, component predictions support match prep, and event simulations address standings and tiebreakers. [Programmatic access](https://statbotics.readthedocs.io/en/latest/) makes it possible to bring those estimates into team analysis. The strength is a common unit across tasks within a game. An estimated contribution is still an inference from alliance results. It cannot establish which robot performed a particular action.

**Narrow view and improvement.** At 560 pixels the year and four tabs remained visible while global navigation collapsed. The loading message gave no indication of the last successful update in this capture. Test access to previously loaded data, explicit freshness and a useful retry path before relying on live rankings at an event. No conclusion about typical uptime follows from this sample.

### Match13

**Navigation and visual hierarchy.** The [home page](https://www.match13.com/) pairs a prominent team/event search with a floating navigation bar, a cloud photograph and a dotted mountain motif. The identity is memorable and search has room to stand out. The Tools menu groups a map, districts, Showdown, Hypothetical and Fresh Tracks. These names invite exploration but give first-time users little help choosing historical comparison versus a future lineup. The [creator’s Showdown example](https://www.chiefdelphi.com/t/match13-com-new-stats-website/524226/43) describes a two-team match history.

**Model and scouting.** The [xP v26.0 explanation](https://www.match13.com/blog/xp-26) separates team evaluation from match prediction. Fast and Slow ratings respond at different rates and combine into xP. Prediction models also use component estimates and match and event context for scores, win probabilities and ranking points. A recent improvement can matter even if the season picture is stable. An analyst comparing candidates should be able to see when recent results disagree with longer-term form, then investigate the relevant matches. Summing displayed ratings alone need not reproduce a forecast.

**Narrow view and improvement.** At 560 pixels the [rankings](https://www.match13.com/teams) kept search, season, filters, column controls, team identities and several scoring components visible. Purple-to-blue emphasis made xP easy to follow down the column. The same density makes small labels and neighboring rows worth testing with a thumb. Abbreviations such as xTele reward returning users. Give new scouts a quick way to check units, meaning and sample size without losing their place. The sampled views support analytical scouting, with no verified observation submission path.

### The Blue Alliance

**Navigation and visual hierarchy.** The [Archimedes 2025 event](https://www.thebluealliance.com/event/2025arc) puts results, rankings, awards, teams, insights, media, scouting and practice under one event identity. On desktop, qualifications sit beside alliance selections and playoffs. Blue linked team numbers, repeated row structure and red/blue grouping make it easy to trace a team through a schedule. The [Team 254 season archive](https://www.thebluealliance.com/team/254/2025) provides the reverse path from a team to its events. A page full of similarly weighted links increases the work of finding one upcoming match.

**Model and scouting.** TBA’s [OPR guide](https://www.thebluealliance.com/opr) describes Offensive Power Rating as an estimate of average contribution at an event. In the standard additive interpretation, each alliance score is approximated by the sum of three team contributions. Repeated partnerships and sparse schedules make individual attribution difficult. Use the recorded result and video to investigate an outlier. Keep actual event rank, estimated points and private observations distinct. A Scouting tab alone does not establish an end-to-end collection workflow.

**Narrow view and improvement.** At 560 pixels the alliance rows stacked, keeping teams aligned with scores. The eight event sections also stacked vertically, leaving only the beginning of qualifications visible near the bottom of the initial view. A direct return to a followed team’s next match would reduce repeated scrolling. The [iOS app listing](https://apps.apple.com/us/app/the-blue-alliance/id1441973916) also documents live event tracking and historical video access. Native behavior was not tested.

### RFORCE

**Navigation and visual hierarchy.** The [prediction report card](https://rforce.bot/first/report-card) is a specialist reference. A black background, cyan accents and prominent heading establish the subject. A numbered methodology block precedes season tables, weekly comparisons and calibration plots. That order helps analysts judge the evidence. On a narrow screen the menu collapses and the caveats occupy most of the first view. A short summary of eligible matches and exclusions attached to each result would help readers who enter midway.

**Model and scouting.** RFORCE compares a weekly rating held steady through an event with live updates after matches. Its report distinguishes retrospectively computed predictions from archived forecasts, identifies tuning seasons and excludes ties from the winner comparison. It explains why Statbotics is absent from the 2026 comparison. This candor is useful when deciding how heavily to weight a prediction. The report is published by a competitor and does not establish an independent winner. It helps analysts choose a model but offers little immediate evidence about a particular robot’s reliability or role.

### Q-FRC Scouter

**Navigation and interaction.** The [project guide](https://github.com/Q-FRC/Scouter) organizes work chronologically. Confirm team and match, enter autonomous actions, record teleop and endgame, present a QR code, then advance. Repeated plus/minus controls and checkboxes reduce changes in interaction during play. Returning to the prior QR code supports recovery after a missed scan. The documentation supports this interaction assessment, but visual styling and actual touch target sizes remain unverified.

**Mobile, data and scouting.** The documented workflow uses a prepared schedule and a QR scanner feeding a spreadsheet. This separates field capture from continuous network access. It introduces operational dependencies on the correct schedule, scanner, receiving spreadsheet and selected cell. Advancing on the device does not itself prove the analyst received a valid record. A transfer receipt, duplicate detection and a missing-match list are worth testing. The output is observed data, with no predictive rating required. Preserve the observer’s original record when deriving aggregates or resolving conflicts.

## Statistical choices that affect trust

| Question | Appropriate evidence | Common mistake to guard against |
| --- | --- | --- |
| Who is seeded higher? | Event standings and season-specific ranking rules | Treating seed as a global strength rating |
| What might a team contribute? | Event OPR or a dated EPA/xP estimate, with scope and units | Reporting estimated points as an observed robot score |
| Who is favored? | A pre-match probability with model version and cutoff | Converting a rating rank directly into odds |
| How likely is a ranking point? | A separate game-specific forecast | Equating a win with every ranking objective |
| Has a robot become more reliable? | Recent observations, counts, missed coverage and video | Counting unobserved matches as failures |
| Was last season stronger? | Within-season percentile with a defined comparison pool | Comparing raw points across different games |

For a future benchmark, freeze predictions before each match and retain the publication time. Compare models on the same eligible matches, report coverage separately, and label backtests. Define treatment of ties, replays, disqualifications and corrected scores before scoring. Separate qualifications from playoffs and early weeks from later events. Keep tuning data apart from the final evaluation.

Winner accuracy measures how often the favorite won. Brier score averages squared probability errors for a binary outcome and penalizes confident mistakes. Calibration asks whether teams given 70% odds win about seven times in ten over enough comparable matches. Mean absolute score error measures the size of point misses. Publish sample counts alongside each metric. A model can pick the right winner and still be badly wrong about the margin or confidence. See the [RFORCE methodology and examples](https://rforce.bot/first/report-card).

## Opportunities in priority order

1. **Carry one match through the whole decision.** Start from a team and event, identify the next six robots, compare likely roles and leave with a short list of partner questions. Preserve the match when opening a team history or replay. Measure how often users must re-enter identifiers or switch tools.
2. **Explain disagreements using evidence.** When a high rating conflicts with two recent breakdown reports, show which matches were observed, when the rating updated and whether video corroborates the reports. Keep private notes team-scoped. Avoid converting unverified comments directly into a public rating.
3. **Make incomplete scouting visible.** Start by testing import of an existing team spreadsheet. Distinguish an observed zero from an absent entry, flag duplicates and show how many scheduled robots have usable observations. Decide whether a native capture tool is warranted only after testing this handoff.
4. **Make forecasts accountable.** Preserve what was predicted at the time, show the outcome afterward and explain how a correction affects history. Separate a hypothetical alliance from a scheduled one. Provide a way to inspect calibration without forcing a model tutorial into every match lookup.
5. **Support alliance selection by role.** Compare candidates against an existing pair’s needs, including autonomous conflicts, endgame compatibility and reliability. Test whether scouts can defend a lower-ranked pick with specific evidence. Keep a global ranking available as a starting point.

## Validation before committing to design

| Test | Task | Evidence to collect |
| --- | --- | --- |
| Competition strategy lead | Prepare a briefing for an archived qualification match using only data available beforehand | Time, tool switches, incorrect lineup assumptions and unanswered questions |
| New scout and experienced scout | Explain the difference between seed, estimated contribution and observed points | Misinterpretations and terms requiring help |
| Scout and data lead | Transfer a missed scan, duplicate and legitimate zero with connectivity interrupted | Lost records, false duplicates and time to reconcile |
| Drive team on real phones | Locate the next match, return from a replay and identify stale data at 360–430 CSS pixels | Wrong taps, scrolling, readability in glare and recovery after reconnecting |
| Alliance captain | Choose between similarly rated candidates with different roles | Whether the captain can cite a match and explain the tradeoff |

Run these tasks first with teams’ existing tools. Include a small team without a dedicated analytics group and a team with an established scouting pipeline. If their largest delay is missing observations, prioritize reconciliation. If they already have reliable coverage but spend time stitching together evidence, prioritize the match briefing. Revisit [product requirements](product-requirements.md) and [design direction](design-direction.md) after those interviews.
