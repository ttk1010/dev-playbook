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
    <>
      {/* iOS 26 以降のホーム画面のアプリは、時計の下から中身にぼかしをかける。上端に固定した、全幅で不透明な要素が
          あるときだけ塗りつぶしに替わるので、どの画面にもこのヘッダーを置き、sticky・top-0・背景色・全幅を外さない */}
      <header className="sticky top-0 z-10 w-full border-b border-line bg-ground">
        <div className="mx-auto flex min-h-14 max-w-xl items-center justify-between pr-2 pl-4">
          <h1 className="text-lg font-bold">一覧</h1>
          <Menu />
        </div>
      </header>
      <main className="mx-auto max-w-xl px-4 pb-8">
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
    </>
  );
}
