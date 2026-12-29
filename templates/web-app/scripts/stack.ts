import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

export type Package = { name: string; version: string; license: string; bundled: boolean };
export type BuildInfo = { app: string; commit: string; packages: Package[] };

const readJson = (path: string) => JSON.parse(readFileSync(path, "utf8"));

/** package.json と、実際に入っている版から技術スタックを集める。手で書き写さないので、ずれない。 */
export function buildInfo(): BuildInfo {
  const pkg = readJson("package.json");
  const list = (deps: Record<string, string> = {}, bundled: boolean) =>
    Object.keys(deps).map((name) => {
      const { version, license } = readJson(`node_modules/${name}/package.json`);
      return { name, version, license: license ?? "不明", bundled };
    });
  return {
    app: pkg.name,
    commit: commit(),
    packages: [...list(pkg.dependencies, true), ...list(pkg.devDependencies, false)],
  };
}

function commit(): string {
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return "不明";
  }
}
