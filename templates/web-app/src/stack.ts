import {
  type SimpleIcon,
  siBiome,
  siGithub,
  siGithubactions,
  siReact,
  siSimpleicons,
  siTailwindcss,
  siTypescript,
  siVite,
  siVitest,
} from "simple-icons";
import type { BuildInfo } from "../scripts/stack";

declare const __BUILD__: BuildInfo;

/** ビルド時に package.json から自動で入る（scripts/stack.ts）。名前・版・ライセンスは手で書かない。 */
export const build: BuildInfo = __BUILD__;

/** メニューの図（StackMap.tsx）の枠。上から並ぶ。arrow は1つ前の枠との関係 */
export const STAGES: Record<string, { label: string; arrow?: string; both?: boolean; main?: boolean }> = {
  make: { label: "作る" },
  check: { label: "確かめる", arrow: "書いたら" },
  ship: { label: "公開する", arrow: "通ったら" },
  screen: { label: "この端末：画面", arrow: "開くと届く", main: true },
  data: { label: "この端末：データ", arrow: "保存・読み出し", both: true, main: true },
  outside: { label: "外のサービス", arrow: "やりとり", both: true },
};
export type Stage = "make" | "check" | "ship" | "screen" | "data" | "outside";

/**
 * 何のために使っているか。依存を足したらここにも足す（無いと tests/stack.test.ts が落ちる）。
 * at は図のどの枠に出すか、mark は枠の中の短い印。ほかの依存の補助なら、代わりに with で相手を書く。
 * logo は公式ロゴ。simple-icons にあれば入れ、無ければ省いて mark の文字を出す。
 */
type Tile = { role: string; at: Stage; mark: string; logo?: SimpleIcon };
export const stack: Record<string, Tile | { role: string; with: string }> = {
  react: { role: "画面を作る", at: "screen", mark: "Re", logo: siReact },
  "react-dom": { role: "画面をブラウザに表示", with: "react" },
  tailwindcss: { role: "見た目", at: "screen", mark: "Tw", logo: siTailwindcss },
  "simple-icons": { role: "この図のロゴ", at: "screen", mark: "SI", logo: siSimpleicons },
  "@tailwindcss/vite": { role: "Vite で Tailwind CSS を使う", with: "tailwindcss" },
  typescript: { role: "言語", at: "make", mark: "TS", logo: siTypescript },
  "@types/node": { role: "Node.js の型", with: "typescript" },
  "@types/react": { role: "React の型", with: "typescript" },
  "@types/react-dom": { role: "React DOM の型", with: "typescript" },
  vite: { role: "開発サーバーとビルド", at: "make", mark: "Vi", logo: siVite },
  "@vitejs/plugin-react": { role: "Vite で React を使う", with: "vite" },
  "vite-plugin-singlefile": { role: "1つの HTML にまとめる", with: "vite" },
  "@resvg/resvg-js": { role: "アイコンの PNG を作る", at: "make", mark: "Rs" },
  "@biomejs/biome": { role: "整形と静的検査", at: "check", mark: "Bi", logo: siBiome },
  vitest: { role: "テスト", at: "check", mark: "Vt", logo: siVitest },
};

/** パッケージ以外で使っているもの。外部の API やサーバーを使い始めたら足す。 */
export const platform: ({ name: string } & Tile)[] = [
  { name: "GitHub Actions", role: "確認と自動の公開", at: "ship", mark: "GA", logo: siGithubactions },
  { name: "GitHub Pages", role: "公開", at: "ship", mark: "GP", logo: siGithub },
  { name: "localStorage", role: "この端末へのデータの保存", at: "data", mark: "LS" },
  { name: "Service Worker", role: "ホーム画面からの起動とオフライン表示", at: "data", mark: "SW" },
];
