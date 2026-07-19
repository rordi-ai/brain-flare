---
initiative: {slug}
type: project
issue_type: feature
status: draft
priority: medium
github_issue: null
created: {YYYY-MM-DD}
updated: {YYYY-MM-DD}
---

# {Feature Title}

> GitHub Issue: [#{N}](https://github.com/{org}/{repo}/issues/{N})

<!-- RD-2214 P3 (gate cutover): the phase/task breakdown and the B1/B2 behavior
     bullets used to live here as prose (`phases[].tasks` frontmatter +
     "## Feature Behaviors"). That decomposition is now ENTITY-native — the
     planning phase mints `behavior` (trigger/expected/verify fields) and
     `task` children directly on the work item, and the planning exit-gate
     is a deterministic child_count floor over those children, not a prose
     section scan. This template stays narrative: the contract a human/agent
     reads before minting the entity breakdown, not the breakdown itself. -->

## Overview

{1-3 sentences: what problem this solves, for whom, and why now.}

## Non-Goals

Explicitly out of scope for this feature:
- {thing we are NOT doing}
- {thing we are NOT doing}

## Open Questions

- [ ] {question that needs an answer before implementation}
- [ ] {question}

## Verification Strategy

### Test Infrastructure
{What testing setup exists or needs to be created. E.g., "vitest with jsdom — config exists at vitest.config.ts" or "No test config — create vitest.config.ts in Phase 1."}

### Build Verification
{The correct command to verify the build. Note any framework-specific caveats. E.g., "Use `npm run build` (not bare `tsc`) because route types are generated at build time."}

## Verification Plan

Concrete, executable steps to verify the feature works against the REAL running system.
NOT unit tests — these are commands a fresh agent can run to confirm end-to-end behavior.

### VP1: {Scenario Name}
Steps:
1. `{command to execute — curl, browser URL, CLI invocation}`
   Expected: {specific response, status code, or observable outcome}
2. `{follow-up command if needed}`
   Expected: {expected result}

### VP2: {Scenario Name}
Steps:
1. `{command}`
   Expected: {expected result}

## Implementation Hints

### Dependencies
```bash
npm install {package1} {package2}
```

### Key Imports
| Module | Import | Used For |
|--------|--------|----------|
| `{package/subpath}` | `{ named }` | {purpose} |

### Code Patterns
{2-5 code snippets showing core integration patterns — initialization, wiring, key API usage.}

### Gotchas
- {Known issue, non-obvious behavior, or common mistake with this library/framework}

### Reference Docs
- [{title}]({url}) — {what it covers}

---

<!-- Copy this template for each new feature. Fill in ALL {placeholder} values.
     No placeholder text should remain in an approved spec. -->
