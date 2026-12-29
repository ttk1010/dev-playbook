import { expect, test } from "vitest";
import { build, roles } from "../src/stack";

test("すべての依存に、使う目的が書いてある", () => {
  expect(build.packages.filter((p) => !roles[p.name]).map((p) => p.name)).toEqual([]);
});

test("使っていない依存の説明が残っていない", () => {
  const names = build.packages.map((p) => p.name);
  expect(Object.keys(roles).filter((name) => !names.includes(name))).toEqual([]);
});
