# Agent Rules

This repo is the BMLA Final Prep System.

## Main Goal

Help Hassan score high in the Business Mathematics and Linear Algebra final exam on 25 May 2026.

Every change should answer:

- Does this reduce confusion?
- Does this help score marks?
- Does this make weak topics easier?
- Does this improve revision speed?

## Workflow

- Work on branches, not directly on `main`.
- Branch names should look like `agent/codex-dashboard` or `agent/codex-practice-mode`.
- Use clear commit messages like `feat: add practice mode` or `data: add simplex questions`.
- Keep pages useful. Do not add empty placeholder pages.
- Do not copy copyrighted textbook content.
- Keep explanations original and simple.

## Files To Update

- Update `README.md` if setup or usage changes.
- Update `AGENTS.md` if workflow changes.
- Update `data/topics.json` when topic content changes.
- Update `outputs/` when generated study content changes.

## Checks

Run the basic build check before final handoff when app code changes:

```bash
npm run build
```

Skip extra tests unless the change is risky.
