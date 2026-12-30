# Web アプリ（試作・自分用）

React 19 + TypeScript + Vite + Tailwind CSS v4、確認は Biome（整形・静的検査）と Vitest（テスト）。ひな形は [templates/web-app/](../templates/web-app/)。

```bash
npm ci
npm run dev      # http://localhost:5173
npm run check    # 静的検査・型・テスト・ビルドをまとめて実行
npm run shots    # ビルドした画面をスマホと PC の大きさで撮り、はみ出し・小さいボタン・エラーを調べる
```

画面とコードは `dist/index.html` の1ファイルにまとまる（`vite-plugin-singlefile`）。

ひな形に、次の3つが最初から入っている。どのアプリでも外さない。

- **技術スタックの表示**：右上のメニュー →「技術スタック」。作る → 確かめる → 公開する → 端末で動く、の図で出て、押すと版・ライセンス・目的が見られる。名前と版は `package.json` から自動で入る。依存を足したら `src/stack.ts` の `stack` に目的と図での置き場所を書く（無いとテストが落ちる）。公式ロゴが [simple-icons](https://simpleicons.org/) にあれば `logo` に入れる（無ければ `mark` の文字が出る）。外部の API やサーバーを使い始めたら `platform` にも足す
- **ホーム画面のアプリ**（PWA）：iPhone のホーム画面から全画面で起動し、つながらないときも開ける
- **iPhone のアプリらしい動き**：長押しで選択・コピーのメニューを出さない（コピーしてほしい所にだけ `copyable` クラスを付ける）。画面の上端は、固定した不透明なヘッダーにする（iOS 26 以降は、無いと時計の下の文字がぼやける。`apple-mobile-web-app-status-bar-style` は付けない）。`<dialog>` は開いた直後に自身へ焦点を移し、「閉じる」に枠線を出さない

## 触ってもらう方法

1. **GitHub Pages（基本はこれ）**：`https://<利用者名>.github.io/<リポジトリ名>/`。下の手順で公開し、iPhone のホーム画面に追加して使う
2. 公開の前に見せる：`dist/index.html` を Claude の Artifact にする。作った直後は本人だけが見られる
3. サーバーやログインが要る：Cloudflare に置く（[fullstack.md](fullstack.md)）

### GitHub Pages に公開する

**URL を知っていれば誰でも開ける。** 非公開リポジトリから出しても、画面とコードは見える。鍵や個人のデータをコードに入れず、公開の前に利用者の確認を取る。

1. リポジトリは非公開のままでよい（この利用者は、非公開リポジトリからの公開で運用ずみ。GitHub の無料プランではできないので、設定画面で断られたらプランを確かめる）
2. 利用者が Settings → Pages → Source を「GitHub Actions」にする
3. Actions の「CI」を `main` で実行し直す。以後は `main` に入るたびに自動で公開される
4. iPhone の Safari で URL を開き、共有 →「ホーム画面に追加」

### アプリの名前とアイコン

- 名前：`package.json` の `name`（リポジトリ名と同じにする）、`index.html` の `title` と `apple-mobile-web-app-title`、`public/manifest.webmanifest` の `name` と `short_name`
- アイコン：`public/icon.svg` を描き替えて `npm run icons`
- 背景色を変えたら、`index.html` の `theme-color` と manifest の2つの色も合わせる

### github.io で気をつけること

- 自分のアプリはすべて同じドメインになり、保存場所を共有する。保存は必ず `src/storage.ts` を通す（アプリ名を付けて分ける）。IndexedDB を使うときも、名前にアプリ名を付ける
- 静的なファイルしか置けない。鍵が要る API は fullstack に進む。Claude を使いたいだけなら、下の「AI を使う」
- ホーム画面のアプリと Safari は、保存場所が別になる。使い始める前にホーム画面へ追加してもらう

### AI を使う

**既定では、API の従量課金を使わない**（使うなら先に利用者へ確認）。読み取りや調べものは Claude の会話の中で行い（契約の範囲内）、結果の JSON をアプリに渡す。アプリは受け取った JSON を必ず検証する。渡し方は2つ：

1. **貼り付け**（まずこれ）：アプリが依頼文と JSON の形をコピーさせ、Claude の返事をボタン1つで取り込む
2. **Claude Code の会話から届ける**（何度も使うとき）：受け取り箱のファイルを `public/` に置いて公開し、アプリが開いたときに取り込む
   - github.io は誰でも読める。中身は暗号化する。端末が Web Crypto で鍵の組を作り、秘密の方は取り出せない形で端末に置き、公開の方だけを Claude に渡す
   - 検証・暗号化・配置までを1つのコマンドにし、手順をそのリポジトリのスキルにする
   - 取り込んだ印を付け、2回取り込まない。公開まで1〜2分かかる

リンクにデータを載せて渡す形は使わない。iPhone ではリンクが Safari で開き、ホーム画面のアプリとは保存場所が違うため届かない。

### Artifact でできないこと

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
