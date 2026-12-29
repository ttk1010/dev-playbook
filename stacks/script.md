# スクリプト・自動化

Python 3.12 以上と uv。依存は `pyproject.toml` と `uv.lock` で固定する。

```bash
uv init --package <名前>
uv add --dev ruff pytest
uv run ruff check . && uv run ruff format --check . && uv run pytest
```

- 元のファイルを上書き・削除しない。書き出しは別の場所にし、消す処理には確認だけの実行（`--dry-run`）を付ける
- 処理は関数に分け、ファイルの読み書きと計算を別にする。計算をテストする
- 定期的に動かすなら GitHub Actions の `schedule`。非公開リポジトリでは実行時間に無料枠がある
- 使う人がコマンドに慣れていないなら、画面を付ける（[web-app.md](web-app.md)）ことも考える
- CI は `templates/web-app/.github/workflows/ci.yml` を参考に、上の確認コマンドを動かす
