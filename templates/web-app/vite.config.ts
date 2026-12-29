import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import { defineConfig } from "vitest/config";
import { buildInfo } from "./scripts/stack.ts";

export default defineConfig({
  // github.io/<リポジトリ名>/ の下でも動くように、相対パスにする
  base: "./",
  plugins: [react(), tailwindcss(), viteSingleFile()],
  define: { __BUILD__: JSON.stringify(buildInfo()) },
  test: { include: ["tests/**/*.test.ts"] },
});
