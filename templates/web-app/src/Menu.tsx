import { type ReactNode, useRef } from "react";
import { build, platform, roles } from "./stack";

/** どのアプリにも付けるメニュー。アプリ固有の項目は children に足す。 */
export function Menu({ children }: { children?: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-label="メニュー"
        onClick={() => dialog.current?.showModal()}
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
        aria-labelledby="menu-title"
        className="m-auto max-h-[85dvh] w-[min(36rem,calc(100%-2rem))] overflow-y-auto rounded-sheet bg-ground px-5 pb-5 text-ink backdrop:bg-black/40"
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
          <Stack />
        </details>
      </dialog>
    </>
  );
}

function Stack() {
  return (
    <div className="pb-2 text-sm">
      {[true, false].map((bundled) => (
        <section key={String(bundled)} className="mt-3">
          <h3 className="text-muted">{bundled ? "アプリに入っているもの" : "開発とビルド"}</h3>
          <dl className="divide-y divide-line">
            {build.packages
              .filter((p) => p.bundled === bundled)
              .map((p) => (
                <Row key={p.name} name={p.name} detail={`${p.version}・${p.license}`} role={roles[p.name]} />
              ))}
          </dl>
        </section>
      ))}
      <section className="mt-3">
        <h3 className="text-muted">サービスとブラウザの機能</h3>
        <dl className="divide-y divide-line">
          {platform.map((p) => (
            <Row key={p.name} name={p.name} role={p.role} />
          ))}
        </dl>
      </section>
      <p className="mt-3 text-muted">コミット {build.commit}</p>
    </div>
  );
}

function Row({ name, detail, role }: { name: string; detail?: string; role?: string }) {
  return (
    <div className="py-2">
      <dt className="flex flex-wrap justify-between gap-x-3">
        <span className="font-bold [overflow-wrap:anywhere]">{name}</span>
        {detail && <span className="text-muted">{detail}</span>}
      </dt>
      <dd>{role}</dd>
    </div>
  );
}
