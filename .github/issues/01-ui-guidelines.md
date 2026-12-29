# Issue #01: UIガイドラインを作る

Labels: enhancement, docs
Milestone: (none)

## Why
AI に UI を作らせると、角丸・余白・影などの細部が揃わず、違和感のある画面になりやすい。アプリごとに同じ指摘を繰り返さないよう、画面を作るときのルールを網羅的に調べて1つにまとめ、どのアプリでも使える形で置いておく。

## Goal
`ui/` に UIガイドライン（文書・トークン・チェックリスト・点検スクリプト・Claude Code の Skill）がそろい、どのアプリでも使える状態にする。

## Tasks
- [ ] Phase 1：調査（観点ごとに具体的な数値と出典を集める）→ 確認
- [ ] Phase 2：ルールを整理して `ui/UI_GUIDELINES.md` にする → 確認
- [ ] Phase 3：`tokens.css`・点検スクリプト・Skill・`CHECKLIST.md` を作る
- [ ] README・`templates/project/CLAUDE.md` を更新し、ADR を書く
- [ ] `ui/HANDOFF.md` を削除する

## Definition of Done
- ガイドの各ルールに、理由・数値・強さ・確かめ方・出典がある
- 点検スクリプトが Motteinai のローカル環境で動き、違反の一覧が出る
- Skill がほかのリポジトリのセッションでも使える（配り方は docs/adr/0001）

## Open questions
- 点検スクリプトを dev-playbook 内で動かすか、各アプリに `npx` で配る形にするか

## Notes
- 詳しい背景・決定事項・手順は [ui/HANDOFF.md](../../ui/HANDOFF.md)
- 適用先の最初の事例：[ttk1010/motteinai](https://github.com/ttk1010/motteinai)（適用は Motteinai のセッションで行う）
