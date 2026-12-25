# Data architecture

## Proposed boundaries

No provider, database or prediction model has been selected. Evaluate coverage, reuse terms, quotas, correction history and update latency before adopting a source.

1. Fetch provider records on the server. Retain source identifiers, retrieval time and revision information where permitted.
2. Validate and normalize teams, seasons, events, matches and alliance participation. Preserve scheduled matches without inventing scores.
3. Derive metrics by season and calculation version. Track inputs so corrected results can trigger recomputation.
4. Serve public aggregates separately from access-controlled scouting observations. Define ownership and retention before collecting private data.

## Validation questions

Can a match be replayed or corrected without double counting? Can a ranking be reproduced for a chosen cutoff? Can we verify that each forecast used only data available before the match? Resolve these questions with representative fixtures before selecting storage and refresh strategies.
