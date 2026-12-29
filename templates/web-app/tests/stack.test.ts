import { expect, test } from "vitest";
import { build, stack } from "../src/stack";

const names = build.packages.map((p) => p.name);

test("すべての依存に、使う目的が書いてある", () => {
  expect(names.filter((name) => !stack[name])).toEqual([]);
});

test("使っていない依存の説明が残っていない", () => {
  expect(Object.keys(stack).filter((name) => !names.includes(name))).toEqual([]);
});

test("補助の相手が、図に出ている", () => {
  const lost = Object.values(stack).filter((s) => "with" in s && !("at" in (stack[s.with] ?? {})));
  expect(lost).toEqual([]);
});
