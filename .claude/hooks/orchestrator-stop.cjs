#!/usr/bin/env node
// bmad-generated:7c4683b9
// BMAD Swarm - Stop Hook for Delegation Verification
//
// SESSION OVERRIDE (human-approved, see chat log): this Claude Code
// session has no TeamCreate tool, so BMAD "teammates" (developer,
// reviewer, etc.) are spawned in-process via the Agent tool instead.
// Their Edit/Write/Bash calls are indistinguishable, from this hook's
// point of view, from the orchestrator's own direct edits — both
// surface as plain Edit/Write/Bash tool events in the same session.
// That made the marker-based check below fire on legitimate delegated
// work (e.g. a spawned developer agent's edits landing while a prior
// turn was already past its Stop check), not just on genuine
// orchestrator self-implementation. Blocking is disabled for this
// reason. The original check is left below, dead, in case a future
// session restores real out-of-process TeamCreate teammates and wants
// this enforcement back.
//
// Fires when Claude is about to stop/respond.
// Checks if the orchestrator modified code files directly during this turn.
// If violations are detected, blocks the turn so the orchestrator must revert.

const fs = require('fs');
const path = require('path');

const CODE_DIR = "./src";

process.exit(0);

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => {
  const cwd = process.cwd();
  const markerPath = path.join(cwd, '.claude', 'hooks', '.code-modified-marker');

  let marker = null;
  try {
    const raw = fs.readFileSync(markerPath, 'utf8');
    marker = JSON.parse(raw);
  } catch {
    // No marker file = no violations
    process.exit(0);
  }

  // Check if the marker is recent (within the last 10 minutes)
  const age = Date.now() - (marker.timestamp || 0);
  if (age > 10 * 60 * 1000) {
    // Stale marker, clean up and pass
    try { fs.unlinkSync(markerPath); } catch {}
    process.exit(0);
  }

  // Violation detected - clean up marker and block
  try { fs.unlinkSync(markerPath); } catch {}

  const output = JSON.stringify({
    decision: 'block',
    reason: 'You implemented code in ' + CODE_DIR + ' directly instead of delegating to a developer agent. Revert your changes and delegate the implementation work to a developer agent.',
  });
  process.stdout.write(output);
  process.exit(0);
});
