import { type FormEvent, useState } from "react";
import { addItem, type Item, isItems } from "./items";
import { Menu } from "./Menu";
import { load, save } from "./storage";

const KEY = "items";

// 見本の画面。アプリに合わせて置き換える。
export function App() {
  const [items, setItems] = useState<Item[]>(() => load(KEY, [], isItems));
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(true);

  function update(next: Item[]) {
    setItems(next);
    setSaved(save(KEY, next));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    update(addItem(items, name, `${Date.now()}-${items.length}`));
    setName("");
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">一覧</h1>
        <Menu />
      </header>
      <form onSubmit={submit} className="mt-6 flex gap-2">
        <label htmlFor="name" className="sr-only">
          名前
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="off"
          className="min-h-11 min-w-0 flex-1 rounded-control border border-muted px-3 text-base"
        />
        <button
          type="submit"
          className="min-h-11 shrink-0 rounded-control bg-accent px-4 font-bold text-on-accent"
        >
          追加
        </button>
      </form>
      {!saved && (
        <p role="alert" className="mt-3">
          この端末に保存できませんでした。閉じると消えます
        </p>
      )}
      {items.length === 0 ? (
        <p className="mt-8 text-muted">まだありません</p>
      ) : (
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3">
              <span className="min-w-0 flex-1 py-2 [overflow-wrap:anywhere]">{item.name}</span>
              <button
                type="button"
                aria-label={`${item.name}を削除`}
                onClick={() => update(items.filter((i) => i.id !== item.id))}
                className="min-h-11 min-w-11 shrink-0 text-muted"
              >
                削除
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
