// 見本の処理。計算や判定はこのように画面から分け、tests/ でテストする。アプリに合わせて置き換える。
export type Item = { id: string; name: string };

export function addItem(items: Item[], name: string, id: string): Item[] {
  const trimmed = name.trim();
  return trimmed ? [...items, { id, name: trimmed }] : items;
}

export function isItems(value: unknown): value is Item[] {
  return (
    Array.isArray(value) &&
    value.every(
      (v) => typeof v === "object" && v !== null && typeof v.id === "string" && typeof v.name === "string",
    )
  );
}
