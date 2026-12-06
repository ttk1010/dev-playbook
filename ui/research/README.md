# UIガイドライン 調査メモ（Phase 1）

UIガイドラインの根拠となる調査結果。ガイド完成後も、各ルールの出典として残す。

- 調査日：2026-12-06
- 結果の一覧（1ルール1行）：[RULES.md](RULES.md)

## 観点ごとのメモ

| ファイル | 観点 |
|---|---|
| [01-shape-spacing.md](01-shape-spacing.md) | 形・余白（入れ子の角丸、グリッド、近接） |
| [02-typography.md](02-typography.md) | 文字（段階、行間、字間、和欧混植） |
| [03-color.md](03-color.md) | 色（コントラスト、灰色、意味のある色） |
| [04-elevation.md](04-elevation.md) | 奥行き（影、重なりの順） |
| [05-motion.md](05-motion.md) | 動き（長さ、加減速、動かすプロパティ、視差効果を減らす設定） |
| [06-touch.md](06-touch.md) | 触る操作（押せる大きさ、親指、Safe Area、押下の反応） |
| [07-alignment.md](07-alignment.md) | 配置（視覚補正） |
| [08-information.md](08-information.md) | 情報の整理（Laws of UX） |
| [09-states.md](09-states.md) | 状態（読み込み・空・エラー・無効・押下・選択中） |
| [10-ai-tells.md](10-ai-tells.md) | AI が作る UI にありがちな違和感 |

## 出典の区別

各項目に次のどれかを付けている。

| 記号 | 意味 | 例 |
|---|---|---|
| **[一次]** | 仕様・公式ガイドライン・公式の実装（トークンのソースコード） | WCAG 2.2、Apple HIG、Material 3 のトークン、JLREQ、デジタル庁デザインシステム |
| **[経験則]** | 個人・企業ブログ・書籍の主張。広く使われているが規格ではない | Refactoring UI、NN/g、Josh W. Comeau、Laws of UX |
| **[未確認]** | 出典の本文を直接読めず、検索結果の要約や記憶に頼ったもの。Phase 2 で確かめるか、強さを下げる | |

## 調べ方の注意

この調査を行った環境は外部への通信が制限されており、`w3.org`・`m3.material.io`・`developer.mozilla.org`・`nngroup.com` などを直接開けなかった。そこで次のように確かめた。

- **WCAG 2.2**：W3C の GitHub リポジトリ [w3c/wcag](https://github.com/w3c/wcag) の `guidelines/sc/` と `guidelines/terms/` の原文を読んだ（勧告本文と同じ文）
- **Material 3**：Google の公式実装 [material-components/material-web](https://github.com/material-components/material-web) の `tokens/versions/v0_192/_md-sys-*.scss` から数値を読んだ。文字の段階は Android 公式ドキュメント（developer.android.com）の Compose 既定値
- **JLREQ（日本語組版処理の要件）**：[w3c/jlreq](https://github.com/w3c/jlreq) の `index.html`（勧告の原文）
- **デジタル庁デザインシステム**：公式トークン [digital-go-jp/design-tokens](https://github.com/digital-go-jp/design-tokens) の `figma/tokens.json` と `examples/app.css`
- **Apple HIG**：developer.apple.com の HIG の JSON 版と、WWDC25 セッション 356 の書き起こし
- **経験則の資料**：ウェブ検索の結果（要約）で確認。本文を読めていないものは [未確認] または「検索要約」と書いた
