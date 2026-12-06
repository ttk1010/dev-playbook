# 02 文字

## 文字サイズの段階

### Apple iOS（Dynamic Type、既定サイズ "Large"）[一次]

| スタイル | サイズ / 行送り (pt) |
|---|---|
| Large Title | 34 / 41 |
| Title 1 | 28 / 34 |
| Title 2 | 22 / 28 |
| Title 3 | 20 / 25 |
| Headline | 17 semibold / 22 |
| Body | 17 / 22 |
| Callout | 16 / 21 |
| Subheadline | 15 / 20 |
| Footnote | 13 / 18 |
| Caption 1 | 12 / 16 |
| Caption 2 | 11 / 13 |

- 本文の既定 17pt、最小 11pt（Accessibility の表）。"avoid Ultralight, Thin, and Light font weights."
- 文字の拡大："give people the option to enlarge text by at least 200 percent"
- 出典：https://developer.apple.com/design/human-interface-guidelines/typography 、https://developer.apple.com/design/human-interface-guidelines/accessibility （表の一部は JSON の要約で確認）

### Material 3（Compose の既定値）[一次]

display 57/64・45/52・36/44、headline 32/40・28/36・24/32、title 22/28・16/24(Medium)・14/20(Medium)、body 16/24・14/20・12/16、label 14/20・12/16・11/16(Medium)
- 出典：https://developer.android.com/develop/ui/compose/designsystems/material3

### デジタル庁デザインシステム（日本語）[一次]

- 文字サイズのトークン：14, 16, 17, 18, 20, 22, 24, 26, 28, 32, 36, 45, 48, 57, 64
- 行間のトークン：100, 120, 130, 140, 150, 160, 170, 175 (%)
- 太さは **400 と 700 の2段だけ**
- 書体：`'Noto Sans JP', sans-serif`、等幅 `'Noto Sans Mono'`
- 文字スタイルの組み合わせ（`examples/app.css`。名前は 種類-サイズ太さ-行間）
  - 本文 `std`：16N-170 / 16N-175 / 17N-170 / 18N-160 / 20N-150 / 22N-150 …、字間 `0.02em`
  - 見出し：20B-160、22B-150、24B-150、26B-150（字間 0.02em）
  - 詰めた表示 `dns`（表・UI 部品向け）：14〜17 で行間 120 / 130
  - 1行の表示 `oln`（ボタン・ラベル）：行間 100、字間 0.02em
  - 大見出し `dsp`：48 / 57 / 64、行間 140
- 出典：https://github.com/digital-go-jp/design-tokens （`figma/tokens.json`、`examples/app.css`）

## 行間

- **[一次] JLREQ**："It is common that the line gap for the kihon-hanmen is set to a value between half em spacing and the one em spacing of the character frame … Half em spacing can be chosen in cases where the line length is short, but one em spacing or close to it is more appropriate when the line length is longer than 35 characters."
  - → 行送りは文字サイズの **1.5〜2.0 倍**。1行が短ければ 1.5、35字を超えるなら 2.0 近く
  - 出典：https://www.w3.org/TR/jlreq/ （原文は https://github.com/w3c/jlreq）
- **[一次] デジタル庁**：本文 1.7〜1.75、見出し 1.5〜1.6、詰めた UI 1.2〜1.3、1行のラベル 1.0
- **[一次] WCAG 2.2 1.4.12 Text Spacing（AA）**：利用者が行間を 1.5 倍、段落後を 2 倍、字間を 0.12 倍、語間を 0.16 倍に変えても内容が欠けないこと。作り手がその値を使う義務ではない
  - → 高さを固定した箱に文字を入れない（はみ出す）
- **[経験則] 欧文**：行送り 120〜145%（Butterick's Practical Typography、検索要約・未読）
- 大きな文字ほど行間を狭くする（Apple・Material・デジタル庁のどの表も、サイズが上がるほど行送りの倍率が下がる）[一次の表から導いたもの]

## 1行の長さ

- **[一次] JLREQ**："The best line length (number of characters per line) is around 52 characters, maximum, in vertical writing mode"（縦組み）
- **[経験則] 欧文 45〜75 字**（Bringhurst、Baymard。今回本文は未読）[未確認]
- スマホ（390 幅、左右 16 余白、16px）だと 1 行 22 字。長さが問題になるのはタブレット・PC の幅。本文の最大幅を 35〜40 字（`max-width: 40em` 前後）に抑える

## 字間

- **[一次] デジタル庁**：本文・見出しとも `letter-spacing: 0.02em`（詰めた表示は指定なし）
- **[経験則]** 和文は全角の箱で組まれるため、見出しなど大きな文字ではすき間が目立つ。`font-feature-settings: "palt"`（プロポーショナル字形）で詰める。本文には使わない（読みにくくなる）[未確認：MDN を開けず]

## 和欧混植

- **[一次] JLREQ**："Inter-character spacing, between hiragana (cl-15), katakana (cl-16) or ideographic characters (cl-19) and Western characters or European numerals, is quarter em spacing." 理由："the design concept of Latin fonts and Japanese fonts are different from each other, so it looks too tight without the spacing"
- **[一次] CSS `text-autospace: ideograph-alpha ideograph-numeric`** がこの四分アキを自動で入れる。Safari 18.4 で対応、MDN では 2025-11 に Baseline（検索要約。Chromium の対応状況は資料によって食い違う）
  - https://developer.mozilla.org/en-US/docs/Web/CSS/text-autospace
- 文言に半角スペースを手で入れて代わりにしない（幅が四分ではなく、改行位置もずれる）[経験則]

## 太さ

- **[一次] デジタル庁**：400 / 700 の2段
- **[一次] Apple**：細い太さ（Ultralight, Thin, Light）を避ける
- **[経験則]** 段階は 2〜3 に絞る。強調は太さ・大きさ・色のどれか1つで足りることが多い（Refactoring UI、検索要約）
