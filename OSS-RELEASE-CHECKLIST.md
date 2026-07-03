# OSS Release Checklist

Steps to take a private repo public, in a sensible order. Distilled from a real
release.

## 1. Secrets — do this first (irreversible once public)

- [ ] Confirm `.env`, local config, and any credentials are **gitignored and
      never committed**: `git log --all -- .env config/... .claude/settings*.json`
      should be empty.
- [ ] Scan history for key-like strings:
      `git grep -nI -e 'sk-' -e 'API_KEY=' $(git rev-list --all)` — the only hits
      should be placeholders in docs, not real keys.
- [ ] Confirm user/private **data** lives outside the repo (the repo tracks code
      and docs only).

## 2. Licensing & metadata

- [ ] Add a `LICENSE` (MIT/Apache-2.0/etc.).
- [ ] Add package metadata: license, authors, keywords, classifiers, project URLs
      (Homepage/Repository).
- [ ] Add `CONTRIBUTING.md` (dev setup, workflow, guidelines).

## 3. README for newcomers ("show, don't tell")

- [ ] Single H1; proper heading hierarchy.
- [ ] Lead with: **What is this? → a real Example → Quickstart**. Move philosophy
      down and link to a charter/vision doc.
- [ ] **Requirements & cost** stated up front (what's required vs optional, and
      what is billable).
- [ ] Visuals: a logo/icon and an overview illustration near the top.
- [ ] Badges (CI, license, language/version).
- [ ] A `TROUBLESHOOTING.md` for common setup snags.

## 4. Repo presentation

- [ ] Set the GitHub **description** and **topics** (`gh repo edit`).
- [ ] Preview the README on GitHub (images, badges, links render correctly).

## 5. Access model

- [ ] Decide who can change code. A solo public repo with **no collaborators**
      already means only you can push/merge — outsiders can only fork and open
      PRs you choose to merge. Add branch protection only if you want it (note it
      also gates your own direct pushes unless admins are excluded).

## 6. Publish & release

- [ ] Flip the repo to **Public**.
- [ ] Tag a release matching your version: `gh release create vX.Y.Z` with notes.

## 7. Announce (optional)

- [ ] Share a short write-up: what it is, a concrete example, the tech stack, and
      the link. Reuse the overview illustration.
