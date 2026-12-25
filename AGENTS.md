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

## Impeccable

Use the project-local `$impeccable` skill for requested frontend design, critique and accessibility work. Read docs/product-requirements.md and docs/design-direction.md first. Treat open questions as undecided. The target is a web analytics application for FRC teams built with Next.js, Tailwind CSS, TanStack Table and Apache ECharts. Keep product discovery separate from interface implementation.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
