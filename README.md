# Dev Playbook

思いついたアイデアを投げると、企画・リポジトリ作成・試作まで Claude Code が進める、**アイデアの入り口**です。開発の進め方、技術の定番構成、UI のルール、ひな形をまとめています。

*An entry point for turning ideas into working prototypes with Claude Code: skills, workflow guides, default stacks, UI rules and templates.*

## 使い方

1. このリポジトリで Claude Code のセッションを開く
2. アイデアをそのまま送る（1行でも、リンクだけでもよい）

```text
買い物リストを家族で共有したい。でも既存アプリは機能が多すぎる
```

3. 質問に答え、1ページの企画を承認する
4. 非公開リポジトリに最小版ができ、触れるリンクが届く
5. 続きは、新しいリポジトリでセッションを開いて進める

「あとで作る」と伝えると、非公開の `ideas` リポジトリにメモだけ残します。このリポジトリは公開なので、アイデアの内容はここに書きません。

## 中身

| 場所 | 内容 |
|---|---|
| [CLAUDE.md](CLAUDE.md) | 入り口の指示。規模ごとの品質と、何を読むかの索引 |
| [.claude/skills/](.claude/skills/) | `idea`（企画）、`new-project`（作成）、`quality-check`（確認） |
| [stacks/](stacks/) | 技術の定番構成 |
| [templates/](templates/) | 新しいリポジトリに入れるひな形（共通、Web アプリ、ADR、Issue） |
| [guides/](guides/) | 開発の流れ、AI との進め方、公開前の確認（英語） |
| [ui/](ui/) | UI ガイドライン（作成中。[引き継ぎ](ui/HANDOFF.md)） |
| [docs/adr/](docs/adr/) | この playbook の設計判断 |

## 考え方

- **小さく確かめる**：最初は試作。使い続けると決まってから品質を上げる
- **承認してから作る**：企画の1ページで合意する
- **動かして確かめる**：実際に見たことだけを「確認した」と言う
- **判断を残す**：戻しにくい判断は ADR に書く
- **使うたびに良くする**：困ったことを、この playbook に返す
