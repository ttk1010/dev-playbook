# ログイン・共有・AI のあるアプリ

[Motteinai](https://github.com/ttk1010/motteinai) の構成。ひな形はまだないので、Motteinai のリポジトリを手本にする。先に [web-app.md](web-app.md) で試作し、価値を確かめてから進む。

| 役割 | 技術 |
|---|---|
| 画面 | web-app と同じ ＋ TanStack Query、動きは Motion |
| API と画面の配信 | Cloudflare Workers（1つの Worker が両方を担当）＋ Hono |
| データ | D1（SQL）、画像は R2 |
| ログイン | Google（`arctic`） |
| AI | Workers AI |
| 公開 | GitHub Actions。`main` に入ると自動で公開 |

手本にする所（Motteinai のリポジトリ内）：

- 設定と公開：`wrangler.jsonc`、`vite.config.ts`、`.github/workflows/deploy.yml`、`docs/SETUP_GUIDE.md`
- 判断の理由：`docs/adr/`。とくに次の3つ
  - 判定はルールで行い、AI はタグ付けだけ（0001）
  - 無料枠に収め、外部が失敗しても機能を落として動き続ける（0002）
  - 秘密の値は GitHub Actions Secrets に置く（0004）

注意：

- Cloudflare と Google のアカウント設定は利用者の作業。手順を先に渡し、待つ間は見本データで進める
- R2 は無料枠を超えると課金される。保存量の上限をコードで決める
- 無料枠やサービスの内容は変わる。使う前に公式の資料で確かめる
