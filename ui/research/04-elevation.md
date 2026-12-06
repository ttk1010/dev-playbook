# 04 奥行き（影）

## 段階を決めて使う

- **[一次] Material 3**：高さは 6 段階 level0〜5 = **0, 1, 3, 6, 8, 12 dp**。M3 は影より色（tonal color overlay）で高さを表すのが基本
  - 出典：material-web `tokens/versions/v0_192/_md-sys-elevation.scss`、https://developer.android.com/develop/ui/compose/designsystems/material3
- **[一次] デジタル庁**：Elevation 1〜8。各段は2層の影の重ね合わせ。上の段ほど y・ぼかし・広がりが大きく、色は同じ `rgba(0,0,0,0.1)`
  - 1：`0 2px 8px 1px` ＋ `0 1px 5px 0` / 2：`0 2px 12px 2px` ＋ `0 1px 6px 0` / 3：`0 4px 16px 3px` ＋ `0 1px 6px 0` / 4：`0 6px 20px 4px` ＋ `0 2px 6px 0` … 8：`0 14px 40px 7px` ＋ `0 3px 16px 0`
  - 出典：digital-go-jp/design-tokens `figma/tokens.json` の `Size/Elevation`

## 光源を1つにそろえる

- **[経験則] Josh W. Comeau「Designing Beautiful Shadows in CSS」（検索要約）**
  - 大きい影ほど高く浮いて見える。高さに合わせて、ずれ（offset）とぼかしを一緒に大きくする
  - 光源の位置（＝影のずれの向き）をすべての影でそろえる。そろっていないと奥行きの錯覚が崩れる
  - 影は1枚より、薄い影を数枚重ねた方が自然
  - 純粋な黒の半透明より、背景の色相を混ぜた影が自然
  - 出典：https://www.joshwcomeau.com/css/designing-shadows/
- **[一次からの導出]** Material とデジタル庁の表はどちらも x = 0、y だけが正（光は真上から）。段が上がると y とぼかしが単調に増える

## 重なりの順と影を対応させる

- 手前にあるもの（シート・ダイアログ・メニュー）ほど強い影。並んだカードどうしは同じ段 [一次からの導出：Material の部品の高さ割り当て]
- **[経験則]** すべての要素に影を付けない。影は「浮いている」ことを伝えるもの。区切りだけなら余白か背景色の差で足りる（Refactoring UI「Use fewer borders」の考え方、検索要約）
- **[経験則]** 影と枠線を両方付けない（どちらか一方）
