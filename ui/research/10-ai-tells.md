# 10 AI が作る UI にありがちな違和感

AI に UI を作らせたときに出やすい「既定のまま」の見た目。どれも単体では間違いではないが、選んだのではなく既定値として出てくるために、どの画面も同じに見え、違和感の元になる。すべて [経験則]。

## 出典

- **Anthropic「frontend-design」Skill**（AI 自身に向けた注意書き）https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md
  - "content chopped into identical rounded cards, one border-radius on everything regardless of hierarchy, the same soft grey shadow (rgba(0,0,0,.1)) under each, and gradient washes as decoration"
  - "a tracked-out ALL-CAPS eyebrow label above every heading"、"meta strings joined with middle dots ('A · B · C')"、"a '→' appended to link and button text"
  - "a big number with a small label, supporting stats, and a gradient accent is the default treatment"
  - "Many generic designs use numbered markers (01 / 02 / 03), but that's only appropriate if the content actually is a sequence"
  - "fade-and-slide-up entrances on each section and hover transitions on every card are the generic default and read as AI-generated"
  - "Accenting just a single word or phrase in a headline"、"Using all caps for labels."
  - "All traits are legitimate for some briefs, but they are defaults rather than choices"
- **紫のグラデーション**：Tailwind の作者 Adam Wathan が 2025-08-07 に X で「5年前に Tailwind UI のすべてのボタンを bg-indigo-500 にしたこと」を冗談めかして謝った投稿。その既定色がチュートリアル・テンプレート経由で AI の出力に広がった、という説明が広く流通している（説明自体は推測）
  - https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p
- **デザイナーの記事（検索要約）**：紫〜青のグラデーション、Inter を選ばずに使う、カードの入れ子、中央寄せのヒーローと3枚の角丸カード
  - https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c
  - https://www.925studios.co/blog/ai-slop-design-tells
  - https://www.superdesign.dev/blog/why-ai-design-looks-generic
- **きっかけの投稿**：Instagram @tacos_jp8「AIでデザインするとなぜキモくなるのか」（入れ子の角丸）

## 一覧

| # | 違和感 | 代わりにすること | 関連 |
|---|---|---|---|
| 1 | どこも同じ角丸（階層に関係なく一律） | 固定・カプセル・同心の3種類で決める。入れ子は 内 = 外 − すき間 | [01](01-shape-spacing.md) |
| 2 | 紫〜青のグラデーション、グラデーションの飾り | 主の色を1つ決め、単色で使う。グラデーションは意味があるときだけ | [03](03-color.md) |
| 3 | 全部中央寄せ | 左揃えが基本。中央は短い見出し・空の状態だけ | [08](08-information.md) |
| 4 | カードの中にカード | 囲みは1段まで。内側は余白と区切り線で分ける | [08](08-information.md) |
| 5 | 意味のない絵文字・アイコン | アイコンは操作か種類を示すときだけ。見出しの飾りに使わない | |
| 6 | 全部の要素に同じ薄い影（rgba(0,0,0,.1)） | 影は浮いているものだけ。段階を決める | [04](04-elevation.md) |
| 7 | 似た灰色が何段階も | 文字3・線1〜2・面2〜3 に絞る | [03](03-color.md) |
| 8 | 余白がどこも同じ | 近いものは狭く、まとまりの間は広く | [01](01-shape-spacing.md) |
| 9 | 書体を選んでいない（Inter・system の既定のまま） | アプリごとに決める項目として、理由を持って選ぶ | [02](02-typography.md) |
| 10 | 見出しの上の英字の小さなラベル（ALL CAPS、字間広め） | 必要なときだけ。日本語の画面では特に不要 | |
| 11 | 大きな数字＋小さなラベル＋グラデーションの統計カード | 数字が主役の画面でだけ使う | |
| 12 | 見出しの一語だけ色を変える | 強調は1画面に1つ。見出しの中で色を分けない | [08](08-information.md) |
| 13 | ボタンやリンクの末尾に「→」 | 次の画面へ進むことが意味を持つときだけ | |
| 14 | 01 / 02 / 03 の番号 | 実際に順番があるときだけ | |
| 15 | 全セクションがふわっと下から出る、全カードに hover の動き | 動きは意味のある変化だけ。頻繁な操作には付けない（Apple） | [05](05-motion.md) |
| 16 | 「A · B · C」のメタ情報、等幅書体の小さなラベル | 情報が必要なときだけ。並べ方を意味で決める | |
| 17 | 説明文・キャッチコピーを足す | ラベル・数字・操作だけ（Motteinai の決まり） | [08](08-information.md) |
| 18 | 正常な状態しかない（空・エラー・読み込み中がない） | すべての状態を作る | [09](09-states.md) |
