# Dev Playbook

A reusable, product-agnostic playbook for building software with an AI coding
agent (e.g. Claude Code) — the workflow, conventions, and templates distilled
from real projects. Drop it into a new project to start the same way every time.

Distilled from the **AI Second Brain** project as the reference implementation.

## What's here

| File | Purpose |
|------|---------|
| [WORKFLOW.md](WORKFLOW.md) | The issue-driven development process: GitHub Issues, branches, PRs, CI, ADRs, milestones. |
| [WORKING-WITH-AI-AGENTS.md](WORKING-WITH-AI-AGENTS.md) | How to instruct and delegate to an AI coding agent effectively. |
| [OSS-RELEASE-CHECKLIST.md](OSS-RELEASE-CHECKLIST.md) | Steps to take a repo public. |
| [templates/CLAUDE.md](templates/CLAUDE.md) | Skeleton engineering guide for the AI agent — copy and adapt per project. |
| [templates/issue-template.md](templates/issue-template.md) | Issue definition (Why / Goal / Tasks / Definition of Done). |
| [templates/adr-template.md](templates/adr-template.md) | Architecture Decision Record. |
| [ui/](ui/) *(in progress)* | UI guidelines (UIガイドライン): rules, tokens, checklist, audit script and a Claude Code skill for building screens. Start from [ui/HANDOFF.md](ui/HANDOFF.md). |

## How to reuse it in a new project

1. **Copy the agent guide.** Put `templates/CLAUDE.md` at your new repo root as
   `CLAUDE.md`, and fill in the project-specific parts (role, mission,
   architecture, structure). This is the single most important reuse step — it
   is how the AI agent knows how to behave.
2. **Set up the skeleton.** Create `.github/issues/` for issue definitions,
   `docs/adr/` with the ADR template and an index, and a CI workflow that runs
   your lint/format/tests on every push and PR.
3. **Work issue-driven.** Follow [WORKFLOW.md](WORKFLOW.md): one issue per
   change, small PRs, green CI before merge, ADRs for significant decisions.
4. **When you publish**, run the [OSS-RELEASE-CHECKLIST.md](OSS-RELEASE-CHECKLIST.md).

## Turning this into a template

This folder can become its own repo:

```bash
git init && git add -A && git commit -m "Initial dev playbook"
```

You can then mark it as a GitHub **template repository** (or a cookiecutter) so
new projects start pre-wired with these conventions.

## Principles behind the playbook

- **Issue-driven, small steps.** Every change starts as an issue; prefer many
  small, reviewable PRs over large ones.
- **Decisions are recorded.** Significant, hard-to-reverse choices become ADRs so
  the "why" survives.
- **The repo gets easier to maintain after every change**, not harder.
- **Tests don't depend on the network or paid APIs.** External services sit
  behind abstractions and are mocked in tests.
- **Docs evolve with code.** README for users, `docs/` for architecture,
  docstrings, ADRs for decisions.
