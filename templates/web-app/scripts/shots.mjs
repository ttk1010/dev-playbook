// 画面を撮り、見落としやすい不具合を調べる。使い方：npm run build && npm run shots [-- "#/画面" …]
// 画像は .shots/ にできる。数字だけで済ませず、必ず画像を開いて見ること。
// 押す・入力するなどの操作は、アプリごとに下の「操作」に足す。
import { mkdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
  console.error("Playwright がありません。Claude Code のクラウド環境で実行するか、手元に入れてください");
  process.exit(1);
}

// github.io と同じく、サブフォルダーに置いて開く
const BASE = "/app/";
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
};
TYPES[".svg"] = "image/svg+xml";
TYPES[".webmanifest"] = "application/manifest+json";
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = normalize(path.startsWith(BASE) ? path.slice(BASE.length) || "index.html" : "..");
  try {
    if (file.startsWith("..")) throw new Error();
    const body = readFileSync(join("dist", file));
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const url = `http://127.0.0.1:${server.address().port}${BASE}`;

mkdirSync(".shots", { recursive: true });
const screens = process.argv.length > 2 ? process.argv.slice(2) : [""];
const problems = [];
const browser = await chromium.launch();
try {
  for (const [size, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["pc", { width: 1280, height: 800 }],
  ]) {
    const context = await browser.newContext({ viewport });
    for (const [i, screen] of screens.entries()) {
      const page = await context.newPage();
      const name = `${size}-${i + 1}`;
      page.on("console", (m) => m.type() === "error" && problems.push(`${name} コンソール：${m.text()}`));
      page.on("pageerror", (e) => problems.push(`${name} エラー：${e.message}`));
      await page.goto(url + screen);
      await page.waitForTimeout(500);
      // 操作：ここに足す（例：await page.getByRole("button", { name: "追加" }).click()）
      await page.screenshot({ path: `.shots/${name}.png` });
      const found = await page.evaluate(() => {
        const list = [];
        const over = document.documentElement.scrollWidth - innerWidth;
        if (over > 0) list.push(`横に ${over}px はみ出しています`);
        for (const e of document.querySelectorAll("button, a, summary, input, select, textarea")) {
          const r = e.getBoundingClientRect();
          if (r.width && (r.width < 43.5 || r.height < 43.5))
            list.push(
              `${Math.round(r.width)}×${Math.round(r.height)}px で小さい：${e.outerHTML.slice(0, 80)}`,
            );
        }
        return list;
      });
      problems.push(...found.map((f) => `${name} ${f}`));
      await page.close();
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}
console.log(`.shots/ に ${screens.length * 2} 枚撮りました`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
}
