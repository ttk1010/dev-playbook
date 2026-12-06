# 06 触る操作

## 押せる大きさ

| 出典 | 値 | 種類 |
|---|---|---|
| Apple HIG（Buttons） | "a button needs a hit region of at least **44x44 pt**"（visionOS は 60x60） | [一次] |
| Apple HIG（Accessibility） | 既定 44x44 pt、最小 28x28 pt | [一次] |
| Material 3 | 押せる範囲 **48×48**（見た目のボタンが 40 でも、上下に余白を足して 48 にする：`height: max(48px, 100%)`、`margin: max(0px, (48px - container-height) / 2) 0`） | [一次：material-web `button/internal/_touch-target.scss`] |
| WCAG 2.2 2.5.8 Target Size (Minimum)（AA） | **24×24** CSS px。小さい場合は、中心に直径 24 の円を置いて隣の押せるものと重ならないこと。文中のリンクなどは例外 | [一次] |
| WCAG 2.2 2.5.5 Target Size (Enhanced)（AAA） | **44×44** CSS px | [一次] |

- まとめ：見た目は小さくてもよいが、**押せる範囲は 44×44 以上**（Web の iOS 向けアプリなので Apple に合わせる）。どうしても無理な場合も 24×24 と間隔の条件は守る
- **[一次] Apple**：押せる要素どうしの間隔は、ベゼル（枠）がある要素で約 12pt、ない要素で約 24pt の余白

## 親指の届く範囲

- **[経験則] Steven Hoober「How Do Users Really Hold Mobile Devices?」（UXmatters 2013、検索要約）**：片手持ち 49%、片手で持って反対の手で操作 36%、両手 15%。操作の 75% は親指
  - 出典：https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php
- よく使う操作は画面の下半分に置く。画面の上の隅は片手では届きにくい（破壊的な操作は届きにくい場所でもよい）[経験則]

## Safe Area

- **[一次] Apple HIG（Layout）**：Safe Area を守らないと Dynamic Island やホームインジケーターが内容と操作を隠す
- Web では `<meta name="viewport" content="viewport-fit=cover">` と `env(safe-area-inset-top / bottom / left / right)` で余白を足す。下に固定するバーやボタンは `padding-bottom: max(16px, env(safe-area-inset-bottom))` のようにする [経験則]
- **[一次] Apple（WWDC25）**："For phone layouts, use a capsule with extra margin to create space near the screen edge."（画面の端の近くのボタンは角丸の画面と同心にならないので、カプセルにして余白を足す）

## 押したときの反応

- **[一次] Apple HIG（Buttons）**："Always include a press state for a custom button."
- **[一次] Material 3**：押下は重ねる色の不透明度 0.12（hover 0.08）
- **[一次] Doherty Threshold（Laws of UX）**：操作から 400ms 以内に反応を返すと集中が途切れない。間に合わない処理は読み込み中の表示を出す
- 押した瞬間（pointerdown）に反応を出す。離した後ではない。反応の長さは約 100ms [経験則：NN/g]
- Web の iOS では `-webkit-tap-highlight-color: transparent` で既定の灰色の四角を消し、自前の押下状態を出す [経験則]
