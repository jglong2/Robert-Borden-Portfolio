# D-001: Pivot from vanilla HTML/CSS/JS to Next.js + React Aria + shadcn

**Date**: 2026-07-31
**Status**: Accepted (human-approved)

## Context

The project was originally scoped as a lightweight, framework-free site (plain HTML/CSS/vanilla JS) for Robert Borden's portfolio. The user requested installing the react-bits `Aurora` background effect via the `shadcn` CLI (`pnpm dlx shadcn@latest add @react-bits/Aurora-JS-CSS`). The `shadcn` CLI requires a React project (component library + framework selection); there was no existing `package.json`.

## Decision

Pivot the project to Next.js (App Router, TypeScript, Tailwind CSS v4), with `shadcn` initialized using the React Aria component library (`-b aria`) and the Nova preset. This was explicitly confirmed by the human as an intentional architecture change, not an incidental side effect of installing one component.

## Consequences

- Stack changes from static HTML/CSS/JS to a Next.js/React/TypeScript app with a pnpm-managed toolchain (build step required).
- `CLAUDE.md` project description updated to reflect the new stack.
- Source now lives under `src/` (App Router convention: `src/app/`, `src/components/`, `src/lib/`), consistent with the existing "Source code is in `./src/`" convention.
- Future stories/architecture work should assume React component patterns (React Aria primitives, shadcn `components.json` conventions) rather than vanilla DOM manipulation.

## Alternatives Considered

- Skip the CLI and hand-port react-bits' vanilla JS/CSS variant of Aurora into the existing static site (keeps vanilla stack, avoids build tooling). Rejected per explicit human choice to pivot to Next.js.
