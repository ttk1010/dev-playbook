# 01 形・余白

## 入れ子の角丸（同心円）

- **[一次] Apple（WWDC25「Get to know the new design system」）**
  - "By aligning radii and margins around a shared center, shapes can comfortably nest within each other."
  - "Capsules use a radius that's half the height of the container. And concentric shapes calculate their radius by subtracting padding from the parent's."
  - "fixed shapes have a constant corner radius." / 入れ子のコンテナは "concentric to allow the system to calculate the inner radii automatically"、"use a concentric shape with a fallback radius."
  - "For phone layouts, use a capsule with extra margin to create space near the screen edge."
  - 出典：https://developer.apple.com/videos/play/wwdc2025/356/
- **[経験則] きっかけの投稿（Instagram @tacos_jp8「AIでデザインするとなぜキモくなるのか」）**：内側 = 外側 − すき間。外 12・すき間 4 → 内 8。同じ値にすると角だけすき間が太く見える
- まとめると、角丸の形は3種類
  1. **固定**：一定の値（カードなど、最上位のもの）
  2. **カプセル**：高さの半分（チップ、丸いボタン）
  3. **同心**：親の角丸 − すき間（親の中に入るもの）。計算結果が小さすぎる（例：0 以下や 4 未満）ときは代わりの値（fallback）を使う
- Motteinai の例：シート 32、内側の余白 16 → 動画の角丸は 16 が正しい（現状 20）

## 角丸の段階

| 段階 | Material 3 [一次] | デジタル庁 [一次] |
|---|---|---|
| none | 0 | — |
| extra-small | 4 | 4 |
| — | — | 6 |
| small | 8 | 8 |
| medium | 12 | 12 |
| large | 16 | 16 |
| extra-large | 28 | 24 / 32 |
| full | 9999 | 9999（Full） |

- 出典：material-web `tokens/versions/v0_192/_md-sys-shape.scss`（corner-none 0px, extra-small 4px, small 8px, medium 12px, large 16px, extra-large 28px, full 9999px）https://github.com/material-components/material-web
- 出典：digital-go-jp/design-tokens `figma/tokens.json` の `Size/BorderRadius`（4, 6, 8, 12, 16, 24, 32, Full）https://github.com/digital-go-jp/design-tokens

## 余白のグリッド

- **[一次] Apple HIG（Accessibility）**："about 12 points of padding around elements that include a bezel"、ベゼルのない要素は "about 24 points of padding works well around the element's visible edges."
  - 出典：https://developer.apple.com/design/human-interface-guidelines/accessibility
- **[未確認] Material 3**：4dp のベースライングリッド、レイアウトは 8dp 単位（m3.material.io を開けず未確認。Material の部品の値はすべて 4 の倍数：ボタンの高さ 40、アイコン 24、押せる範囲 48）
- **[経験則] Refactoring UI（検索要約）**：余白は等間隔ではなく段階を広げる。4, 8, 12, 16, 24, 32, 48, 64, 96, 128…。近い値どうしで迷わないよう、選べる値を絞る
  - 出典（二次）：https://rjseymour66.github.io/webdev/refactoring-ui/ 、4pt と 8pt の議論 https://uxdesign.cc/goodbye-8-point-grid-hello-4-point-grid-1aa7f2159051
- **[経験則] 近接（余白で意味を作る）**：関係の深いものほど近づける。目安：同じまとまりの中 8〜12、まとまりどうし 16〜24、区切り（セクション）32〜64（検索要約、複数の二次資料）
  - Laws of UX「Law of Proximity」："Objects that are near, or proximate to each other, tend to be grouped together." https://lawsofux.com/law-of-proximity/
- **含まれる余白 < 外側の余白**：まとまりの中の余白は、まとまりとまとまりの間より狭くする（近接から導かれる。外 ≤ 内 だとグループが崩れる）

## 画面の端

- **[一次] Apple HIG（Layout）**："Respecting the safe area is essential to make sure system UI and hardware features like the Dynamic Island don't obstruct content and controls." 数値の余白は "predefined layout guides" に任せており、iOS の数値は書かれていない
- **[未確認] iOS の標準の左右余白は 16pt（コンパクト幅）/ 20pt（広い幅）**：UIKit の `layoutMargins` の既定値として知られるが、今回は公式文書で確認できていない
