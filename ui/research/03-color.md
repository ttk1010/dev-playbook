# 03 色

## コントラスト比（WCAG 2.2）[一次]

| 基準 | レベル | 値 |
|---|---|---|
| 1.4.3 Contrast (Minimum) | AA | 文字 **4.5:1**。大きな文字は **3:1** |
| 1.4.6 Contrast (Enhanced) | AAA | 文字 7:1、大きな文字 4.5:1 |
| 1.4.11 Non-text Contrast | AA | 部品と状態を見分けるのに必要な部分（枠・アイコン・トグルなど）と、図の必要な部分は隣の色と **3:1** |
| 1.4.1 Use of Color | A | 色だけで情報・操作・反応の促し・区別を伝えない |

- 大きな文字："at least 18 point or 14 point bold or font size that would yield equivalent size for Chinese, Japanese and Korean (CJK) fonts"（CSS で 24px、太字なら 約 18.66px）
- コントラスト比：(L1 + 0.05) / (L2 + 0.05)。L は相対輝度 L = 0.2126R + 0.7152G + 0.0722B（各成分は sRGB を線形化：≤0.04045 なら /12.92、それ以外は ((c+0.055)/1.055)^2.4）
- 無効な部品（inactive）と飾りの文字はコントラストの要件がない
- 出典：https://www.w3.org/TR/WCAG22/ （原文 https://github.com/w3c/wcag の `guidelines/sc/20/contrast-minimum.html`、`21/non-text-contrast.html`、`terms/20/contrast-ratio.html`、`terms/20/relative-luminance.html`、`terms/20/large-scale.html`）
- **[一次] Apple HIG** も同じ値を表で示す（17pt 以下 4.5:1、18pt 以上 3:1、太字 3:1）。"Increase Contrast" 設定のときに、よりコントラストの高い配色を出すこと
- 半透明の面（Liquid Glass など）の上の文字は、背景によって比が変わる。一番明るい／暗い背景の上でも基準を満たすか確かめる [経験則]

## 灰色と色の数

- **[経験則] Refactoring UI（検索要約）**
  - 灰色は 8〜10 段階用意する（画面のほとんどは灰色）
  - 灰色にわずかに色味を混ぜる（青みで冷たく、茶色みで暖かく）
  - 真っ黒（#000）ではなく、ごく濃い灰色から始める
  - 出典（二次）：https://rjseymour66.github.io/webdev/refactoring-ui/
- **[一次] Material 3**：色は「役割」で決める（primary / on-primary / surface / on-surface …）。面の色と、その上に乗せる文字の色（on-色）を必ず組で持つ
- **[経験則]** 実際に画面で使う灰色の段は、文字3（主・副・補足）＋線1〜2＋面2〜3 程度に絞る。似た灰色が何段もあると、違いが意図に見えない（AI の作例への指摘、[10-ai-tells.md](10-ai-tells.md)）

## 意味のある色

- 色に意味（主操作・危険・成功・注意）を割り当てたら、それ以外の目的で使わない [経験則]
- 主の色（brand / accent）は1つ。強調したい場所だけに使う。画面の大部分は灰色と白 [経験則]
- 色だけで状態を伝えない（WCAG 1.4.1）[一次]：エラーは色＋アイコン＋文言

## 状態の色（Material 3 の state layer）[一次]

上に重ねる色の不透明度：hover 0.08、focus 0.12、pressed 0.12、dragged 0.16。無効：中身 0.38、面 0.12。
- 出典：material-web `_md-sys-state.scss`、`_md-comp-filled-button.scss`
