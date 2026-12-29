import { expect, test } from "vitest";
import { addItem, isItems } from "../src/items";

test("前後の空白を取って末尾に足す", () => {
  expect(addItem([{ id: "1", name: "牛乳" }], " 卵 ", "2")).toEqual([
    { id: "1", name: "牛乳" },
    { id: "2", name: "卵" },
  ]);
});

test("空の名前は足さない", () => {
  expect(addItem([], "  ", "1")).toEqual([]);
});

test("形の違う保存データを見分ける", () => {
  expect(isItems([{ id: "1", name: "卵" }])).toBe(true);
  expect(isItems([{ id: 1 }])).toBe(false);
  expect(isItems(null)).toBe(false);
});
