# Working with an AI Coding Agent

How to instruct and delegate to an AI coding agent (e.g. Claude Code) so it
produces reviewable, trustworthy work. These patterns are distilled from real
sessions; they apply regardless of the specific product.

## 1. Write the agent an engineering guide (`CLAUDE.md`)

The single highest-leverage artifact. A project-root `CLAUDE.md` tells the agent
its **role**, the **mission**, **engineering principles**, the **workflow to
follow**, **coding standards**, and **what it must not do** (e.g. don't redefine
product goals). Start from [templates/project/CLAUDE.md](../templates/project/CLAUDE.md).

Order of authority: if you have several guiding docs, state the priority
explicitly (e.g. product charter > CLAUDE.md > README) so conflicts resolve
predictably.

## 2. Choose an interaction mode per task

- **Plan → approve → implement.** For anything non-trivial or ambiguous, have the
  agent propose a plan and wait for approval before coding. Good default.
- **Delegated self-run.** Once a plan is approved and the pattern is established,
  let it run autonomously through a set of issues — *with guardrails*: "only stop
  to ask when a decision is genuinely mine; otherwise proceed with your
  recommendation and tell me what you decided."

Make the boundary explicit. The agent should act on obvious defaults and only
escalate real forks.

## 3. Make decisions surface, not hide

- Ask the agent to **flag the choices it made** ("I did X this way because …") so
  you can course-correct in review.
- For genuine forks (schema shape, trigger UX, cost tradeoffs), it should present
  options with a recommendation and let you pick.
- Turn accepted significant decisions into **ADRs** so they're not re-litigated.

## 4. Keep it honest and safe

- Require it to **report outcomes faithfully**: if tests fail, show the output; if
  a step was skipped, say so. Don't accept "done" without evidence.
- **Confirm before irreversible or outward-facing actions** (publishing, deleting,
  sending) unless you've durably authorized them.
- The agent should **not widen its own permissions** — permission/allow-rules are
  the human's call. Have it document what to add, and you apply it.

## 5. Control cost

- Unit tests use mocks (free). Reserve real, billable runs for meaningful
  verification, and you choose the inputs.
- Build cost controls into the product early (idempotency so re-runs don't
  re-charge; flags to skip the expensive parts).
- Prefer pushing "smart but occasional" work onto a subscription-based agent
  rather than paying per-call APIs, when that's an option.

## 6. Give it durable memory

Record stable preferences and feedback ("for billable tests, I pick the input")
in the agent's persistent memory so they survive across sessions — but keep
memory for what isn't already captured in code, git history, or `CLAUDE.md`.

## 7. Multi-session / handoffs

When work spans sessions or parallel agents on the same repo:
- Pull latest before starting; commit with **explicit paths** (avoid `git add -A`
  sweeping in stray/untracked files).
- Write a short handoff note (what changed, exact commands, follow-ups).
- Only one session commits at a time to a shared working tree.

## Anti-patterns to avoid

- Vague instructions ("make it better") — give concrete goals and constraints.
- One giant PR — decompose into issues and small PRs.
- Letting the agent invent product philosophy or schema without discussion.
- Trusting "it works" without a real run for anything external or billable.
