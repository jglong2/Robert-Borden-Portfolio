# Robert Borden Portfolio

Portfolio website for Robert Borden, a Mechanical Engineering student at Texas Tech University.

Built with Next.js (App Router), React, Tailwind CSS v4, and shadcn / React Aria.

## Development

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm test     # run the test suite
pnpm build    # production build
```

## Layout

- `src/app/` — pages (`/` home, `/models` 3D CAD viewer)
- `src/components/` — page sections and visual effects
- `src/lib/` — data (`models-data.ts`) and utilities
- `public/` — images, project screenshots, resume PDF, and `.glb` 3D models (see `public/models/README.md`)
