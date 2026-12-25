# Development progress

## Project foundation

- Initialized the Next.js App Router with strict TypeScript and Tailwind CSS.
- Added TanStack Table and Apache ECharts as dependencies for future features.
- Established source directories, development scripts and planning documents.
- Left the home route blank. No feature screens, data feeds or scouting storage exist.

## Next milestone

Agree on the primary user and first workflow in [product requirements](product-requirements.md). Use that decision to review [design direction](design-direction.md) and evaluate [data sources](data-architecture.md). Record approvals here before implementing the interface.

## Tooling notes

Lint, strict type checking and the production build passed on Node.js 25.2.1. Node.js 24 is the intended development baseline. Both Next.js scripts use Webpack because the setup environment blocked Turbopack's internal CSS worker port. ESLint 9 is deprecated but matches the Next.js plugins' peer ranges. Revisit when those plugins support ESLint 10.
