import { type ReactNode, useRef } from "react";
import { StackMap } from "./StackMap";

/** どのアプリにも付けるメニュー。アプリ固有の項目は children に足す。 */
export function Menu({ children }: { children?: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-label="メニュー"
        onClick={() => {
          dialog.current?.showModal();
          // そのままだと「閉じる」に焦点が移り、枠線が出る
          dialog.current?.focus();
        }}
        className="grid size-11 shrink-0 place-items-center rounded-control"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        tabIndex={-1}
        aria-labelledby="menu-title"
        className="m-auto outline-none max-h-[85dvh] w-[min(36rem,calc(100%-2rem))] overflow-y-auto rounded-sheet bg-ground px-5 pb-5 text-ink backdrop:bg-black/40"
      >
        <div className="sticky top-0 flex items-center justify-between bg-ground py-3">
          <h2 id="menu-title" className="text-lg font-bold">
            メニュー
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="min-h-11 min-w-11 rounded-control"
          >
            閉じる
          </button>
        </div>
        {children}
        <details className="border-t border-line">
          <summary className="flex min-h-11 cursor-pointer items-center py-2 font-bold">技術スタック</summary>
          <StackMap />
        </details>
      </dialog>
    </>
  );
}
