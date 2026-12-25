# Project conventions

## Current phase

Read docs/progress.md before changing scope. Keep the home route blank until the owner approves product and design direction. Record decisions separately from proposals.

## Engineering

- Use npm and commit package-lock.json with dependency changes.
- Use strict TypeScript and the @/ alias for imports across modules. Keep routes thin and group feature code in src/features.
- Default to Server Components. Isolate browser interactions in small Client Components. Use Tailwind CSS for styling, TanStack Table for tables and Apache ECharts for charts once interface work begins.
- Keep credentials and provider requests in src/server. Never expose private scouting records in public responses, caches or logs.
- Validate external data at ingestion. Keep season-specific rules separate from shared math. Distinguish missing observations from zero and predictions from results.
- Document metric definitions and add deterministic fixture tests with the first calculation. Include ties, incomplete matches and corrections where applicable.

## Verification

Run npm run check and npm run build before handing off changes. Report any skipped or failing checks. Update docs/progress.md for milestones and the relevant planning document for decisions.
