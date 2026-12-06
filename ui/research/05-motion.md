# 05 動き

## 長さ

- **[一次] Material 3 の duration トークン**（ms）
  - short 50 / 100 / 150 / 200、medium 250 / 300 / 350 / 400、long 450 / 500 / 550 / 600、extra-long 700〜1000
  - 出典：material-web `tokens/versions/v0_192/_md-sys-motion.scss`
- **[経験則] NN/g「Executing UX Animations: Duration and Motion Characteristics」（検索要約）**
  - 多くのアニメーションは 100〜500ms。ほとんどの場合 100〜400ms が適切で、400ms は大画面での大きな移動用
  - チェックボックスやトグルのような単純な反応は約 100ms
  - モーダルが入ってくるような大きな変化は 200〜300ms
  - 「違和感のない一番短い長さ」を探す。長すぎることの方が多い
  - 出典：https://www.nngroup.com/articles/animation-duration/
- **[一次] Apple HIG（Motion）**："Aim for brevity and precision in feedback animations." "In apps, generally avoid adding motion to UI interactions that occur frequently." "Let people cancel motion." 数値の長さは書かれていない
  - 出典：https://developer.apple.com/design/human-interface-guidelines/motion
- 目安のまとめ：押した反応 100、小さな変化 150〜200、画面の一部が出入り 200〜300、画面全体の切り替え 300〜400。500 を超えない

## 加速・減速（easing）

- **[一次] Material 3**
  - standard `cubic-bezier(0.2, 0, 0, 1)`
  - standard-decelerate（入ってくるもの）`cubic-bezier(0, 0, 0, 1)`
  - standard-accelerate（出ていくもの）`cubic-bezier(0.3, 0, 1, 1)`
  - emphasized-decelerate `cubic-bezier(0.05, 0.7, 0.1, 1)`
  - emphasized-accelerate `cubic-bezier(0.3, 0, 0.8, 0.15)`
- 入ってくるものは減速（ease-out）、出ていくものは加速（ease-in）、画面内の移動は両方（standard）。`linear` は進捗バーなど以外で使わない [一次の名前づけから導出・経験則]
- 出ていく動きは入る動きより短くてよい [経験則、未確認]

## 動かすプロパティ

- **[経験則・Chrome チーム] web.dev「How to create high-performance CSS animations」（検索要約）**：安く動かせるのは `transform` と `opacity` の2つ。ほかのプロパティはレイアウトや再描画を起こすので、どうしても必要なとき以外は避ける。`will-change` は性能問題が出たときだけ控えめに
  - 出典：https://web.dev/articles/animations-guide

## 動きを減らす設定

- **[一次] Apple HIG（Accessibility）**："ensure your app or game responds by reducing automatic and repetitive animations." 具体策："Replacing transitions in x-, y-, and z-axes with fades to avoid motion"、"Tightening animation springs to reduce bounce effects."
- **[一次] WCAG 2.2 2.3.3 Animation from Interactions（AAA）**："Motion animation triggered by interaction can be disabled, unless the animation is essential"
- **[一次] WCAG 2.2.2 / 2.3.1**：5秒を超えて自動で動き続けるものは止められること、1秒に3回を超えて点滅しない（原文の数値は今回未抽出：[未確認]）
- Web では `@media (prefers-reduced-motion: reduce)` で、移動・拡大をフェードに置き換えるか止める
- **[一次] Apple**：0.2Hz 前後でゆっくり揺れる動きは避ける（visionOS の記述。酔いやすい）
