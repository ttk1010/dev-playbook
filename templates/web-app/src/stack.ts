import type { BuildInfo } from "../scripts/stack";

declare const __BUILD__: BuildInfo;

/** ビルド時に package.json から自動で入る（scripts/stack.ts）。名前・版・ライセンスは手で書かない。 */
export const build: BuildInfo = __BUILD__;

/** 何のために使っているか。依存を足したらここにも足す（無いと tests/stack.test.ts が落ちる）。 */
export const roles: Record<string, string> = {
  react: "画面",
  "react-dom": "画面をブラウザに表示",
  typescript: "言語",
  vite: "開発サーバーとビルド",
  "vite-plugin-singlefile": "1つの HTML にまとめる",
  "@vitejs/plugin-react": "Vite で React を使う",
  tailwindcss: "見た目",
  "@tailwindcss/vite": "Vite で Tailwind CSS を使う",
  "@biomejs/biome": "整形と静的検査",
  vitest: "テスト",
  "@resvg/resvg-js": "アイコンの PNG を作る",
  "@types/node": "Node.js の型",
  "@types/react": "React の型",
  "@types/react-dom": "React DOM の型",
};

/** パッケージ以外で使っているもの。外部の API やサーバーを使い始めたら足す。 */
export const platform: { name: string; role: string }[] = [
  { name: "GitHub Pages", role: "公開" },
  { name: "GitHub Actions", role: "確認と自動の公開" },
  { name: "localStorage", role: "この端末へのデータの保存" },
  { name: "Service Worker / Web App Manifest", role: "ホーム画面からの起動とオフライン表示" },
];
