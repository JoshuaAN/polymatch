# FRC Analytics

A planning-stage analytics website for FIRST Robotics Competition. The home route intentionally renders a blank document. No provider credentials or database are needed.

## Local development

Use Node.js 24 (see `.nvmrc`) and npm. From the repository root run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Wait for Next.js to compile the route. A blank page is expected.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check Next.js and TypeScript conventions |
| `npm run typecheck` | Generate route types and run strict TypeScript |
| `npm run check` | Run lint and type checks |
| `npm run build` | Produce a production build |
| `npm start` | Serve the most recent production build |

## Structure

- `src/app` holds Next.js App Router entry points and the Tailwind CSS import.
- `src/features` is reserved for feature modules, including future TanStack Table and Apache ECharts integrations.
- `src/lib` holds shared types and pure calculations.
- `src/server` holds provider clients and persistence code.
- `public` holds static files.

Start with [product requirements](docs/product-requirements.md) and [design direction](docs/design-direction.md). See [data architecture](docs/data-architecture.md), [progress](docs/progress.md), and [project conventions](AGENTS.md) before implementation.
