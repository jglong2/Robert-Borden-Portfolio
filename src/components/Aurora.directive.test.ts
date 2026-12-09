import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Aurora uses hooks (useEffect/useRef) and browser APIs (window,
// requestAnimationFrame), so it must be a client component under the App
// Router. It has no jsdom-testable WebGL behavior (ogl needs a real
// canvas context), so we verify the required directive is present instead.
const auroraPath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "Aurora.jsx"
);

describe("Aurora component source", () => {
  it('declares "use client" as its first line so it can run in the App Router', () => {
    const source = readFileSync(auroraPath, "utf-8");
    const firstLine = source.split("\n")[0].trim();
    expect(firstLine).toMatch(/^["']use client["'];?$/);
  });
});
