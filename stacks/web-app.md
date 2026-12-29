# Web アプリ（試作・自分用）

React 19 + TypeScript + Vite + Tailwind CSS v4、確認は Biome（整形・静的検査）と Vitest（テスト）。ひな形は [templates/web-app/](../templates/web-app/)。

```bash
npm ci
npm run dev      # http://localhost:5173
npm run check    # 静的検査・型・テスト・ビルドをまとめて実行
```

ビルドすると `dist/index.html` の1ファイルになる（`vite-plugin-singlefile`）。

## 触ってもらう方法

1. **Claude の Artifact（最初はこれ）**：`dist/index.html` を Artifact として公開する。作った直後は本人だけが見られ、iPhone でもリンクを開くだけで触れる
2. 自分用に使い続ける：Cloudflare に置く（[fullstack.md](fullstack.md)）
3. どちらも使えないとき：`dist/index.html` をファイルで渡し、画面の撮影を添える

Artifact の中では、次のことができない。必要なら 2 に進む。

- 外部の API との通信、外部の画像の読み込み
- カメラ、マイク、位置情報、通知、ファイルのダウンロード
- `alert` / `confirm` / `prompt`（画面の中に作る）

## データの保存

- ひな形の `src/storage.ts` を使う。端末のブラウザ（localStorage）に保存し、使えない環境でも画面は動く
- 端末をまたがず、ブラウザのデータを消すと無くなる。長く使うデータなら fullstack に進む
- 保存の形を変えるときは、前に保存したデータも読めるようにする

## 書き方

- 計算や判定は画面から分けて `src/*.ts` に置き、`tests/` でテストする
- 色・角丸などの値は `src/index.css` の `@theme` に置き、画面に直接書かない
