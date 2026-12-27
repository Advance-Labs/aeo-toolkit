# Skill evals

Each folder under `evals/skills/` is a small broken site plus the prompt a user would type. CI checks
that every fixture really fails its target rules.

To run the agents:

```bash
SKILL_EVALS=1 pnpm --filter @advance-labs/chrome-extension exec vitest run src/lib/skill-evals.test.ts
```

Each run copies the site and only the skill under test into a temp dir, runs `claude -p`, and
re-audits.

This file lives outside `skills/` on purpose: the plugin ships that folder, and the Claude plugin
directory refuses text that contains commands.
