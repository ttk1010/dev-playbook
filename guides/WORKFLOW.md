# Development Workflow

An issue-driven workflow that keeps changes small, reviewable, and traceable.
Works whether a human or an AI agent is doing the implementation.

> How much of this applies depends on the size of the project: see the table in
> [CLAUDE.md](../CLAUDE.md#規模). A prototype needs none of the issues, milestones
> or ADRs below.

## 1. Everything starts as an issue

Before writing code, capture the change as a GitHub Issue. Keep a markdown copy
under `.github/issues/NN-slug.md` so issue definitions are version-controlled and
diffable, then create the issue from it:

```bash
gh issue create --title "Issue #NN: <title>" --body-file .github/issues/NN-slug.md
```

In a Claude Code cloud session `gh issue` and `gh pr` are refused; use the REST API:

```bash
gh api repos/OWNER/REPO/issues -f title="Issue #NN: <title>" -F body=@.github/issues/NN-slug.md
```

Each issue uses the [issue template](../templates/issue-template.md): **Why / Goal /
Tasks / Definition of Done**. Add **Open questions** when design decisions remain.

> Numbering tip: the logical issue number in the filename/title (`Issue #NN`) is
> your own sequence; GitHub assigns its own issue numbers, which will diverge if
> issues are filed out of order. Refer to work by the logical number and link the
> GitHub URL.

## 2. Group work with milestones

- **Phases / milestones** group related issues toward a usable increment
  (e.g. "Phase 2 — …", or a themed milestone like "OSS Release").
- **Standalone enhancements** that don't fit a phase can be milestone-less issues.
- Close the milestone when all its issues are done.

## 3. Branch

- Code changes: `feature/<name>`, `fix/<name>`, `refactor/<component>`.
- Docs-only or trivial fixes may go straight to the default branch (decide a
  policy and be consistent).

## 4. Implement in small steps

For each issue: read it → explain the plan → (get approval if collaborating) →
implement → run tests → summarize → open a PR. Prefer several small PRs over one
large one. Don't bundle unrelated changes.

## 5. Test and lint locally, then in CI

- Every non-trivial change ships with tests. Tests must **not** require the
  network or paid APIs — put external services behind abstractions and inject
  mocks/fakes.
- Run format, lint, and tests before pushing. CI runs the same on every push and
  PR; **a PR merges only when CI is green**.

## 6. Pull request → squash merge

- One PR per issue; body references the issue (`Closes #NN`).
- **Squash merge**, then delete the branch. A commit-title convention like
  `Title (#issue) (#pr)` keeps history readable.
- Keep the default branch always releasable.

## 7. Record significant decisions as ADRs

When a choice is significant and hard to reverse (schema, architecture,
cost/interface strategy), write an [ADR](../templates/adr-template.md) under
`docs/adr/` and add it to the index. ADRs are immutable once **Accepted** —
supersede with a new ADR rather than editing.

## 8. Verify what matters with real runs

Unit tests are mocked, but for anything billable or externally dependent, do a
real end-to-end run before calling it done. For real/billable tests, let the
**user pick the input** (don't spend on inputs you chose).

## Commit hygiene

- Commit messages describe **intent** ("Add the vault index", not "fix").
- Never commit secrets. Keep `.env`, local config, and credentials gitignored,
  and scan history before going public (see the OSS checklist).
- Ignore build/tooling artifacts (`*.egg-info/`, `node_modules/`, caches).
