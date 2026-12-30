import { useState } from "react";
import type { SimpleIcon } from "simple-icons";
import { build, platform, STAGES, type Stage, stack } from "./stack";

type Tile = {
  name: string;
  mark: string;
  logo?: SimpleIcon;
  role: string;
  detail?: string;
  with: { name: string; role: string; detail: string }[];
};

/** package.json の依存と、サービス・ブラウザの機能を、使う場面ごとに集める */
function tilesAt(stage: Stage): Tile[] {
  const detail = (name: string) => {
    const p = build.packages.find((x) => x.name === name);
    return p ? `${p.version}・${p.license}` : "";
  };
  const packages = Object.entries(stack).flatMap(([name, s]): Tile[] => {
    if (!("at" in s) || s.at !== stage) return [];
    const partners = build.packages.flatMap((p) => {
      const o = stack[p.name];
      return o && "with" in o && o.with === name
        ? [{ name: p.name, role: o.role, detail: detail(p.name) }]
        : [];
    });
    return [{ name, mark: s.mark, logo: s.logo, role: s.role, detail: detail(name), with: partners }];
  });
  return [...packages, ...platform.filter((p) => p.at === stage).map((p) => ({ ...p, with: [] }))];
}

/** 技術スタックの図。上から順に、作ってから手元で動くまで。押すと詳しく出る */
export function StackMap() {
  const [open, setOpen] = useState<string>();
  const stages = (Object.keys(STAGES) as Stage[])
    .map((id) => ({ id, ...STAGES[id], tiles: tilesAt(id) }))
    .filter((s) => s.tiles.length);
  return (
    <div className="pb-2 text-sm">
      <ol>
        {stages.map((s, i) => {
          const picked = s.tiles.find((t) => t.name === open);
          return (
            <li key={s.id}>
              {i > 0 && (
                <div className="flex items-center justify-center gap-1 py-1 text-xs text-muted">
                  <svg
                    viewBox="0 0 12 20"
                    className="h-5 w-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden
                  >
                    <path
                      d={s.both ? "M6 2v16M2 6l4-4 4 4M2 14l4 4 4-4" : "M6 1v17M2 14l4 4 4-4"}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {s.arrow}
                </div>
              )}
              <section
                className={`rounded-sheet border p-3 ${s.main ? "border-2 border-accent" : "border-line"}`}
              >
                <h3 className="font-bold">{s.label}</h3>
                <ul className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(4.25rem,1fr))] gap-2">
                  {s.tiles.map((t) => (
                    <li key={t.name}>
                      <button
                        type="button"
                        aria-expanded={t.name === open}
                        onClick={() => setOpen(t.name === open ? undefined : t.name)}
                        className={`flex size-full min-h-16 flex-col items-center gap-1 rounded-control px-0.5 py-2 ${t.name === open ? "bg-accent text-on-accent" : "bg-soft"}`}
                      >
                        {t.logo ? (
                          <Logo icon={t.logo} on={t.name === open} />
                        ) : (
                          <span
                            className="grid h-6 place-items-center text-xl leading-none font-bold"
                            aria-hidden
                          >
                            {t.mark}
                          </span>
                        )}
                        <span className="text-center text-[11px] leading-tight [overflow-wrap:anywhere]">
                          {t.name.replace(/^@[^/]+\//, "")}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                {picked && (
                  <dl className="mt-3 space-y-2" aria-live="polite">
                    <Detail name={picked.name} role={picked.role} detail={picked.detail} />
                    {picked.with.map((w) => (
                      <Detail key={w.name} {...w} />
                    ))}
                  </dl>
                )}
              </section>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-muted">コミット {build.commit}</p>
    </div>
  );
}

function Detail({ name, role, detail }: { name: string; role: string; detail?: string }) {
  return (
    <div>
      <dt className="flex flex-wrap justify-between gap-x-3">
        <span className="font-bold [overflow-wrap:anywhere]">{name}</span>
        {detail && <span className="text-muted">{detail}</span>}
      </dt>
      <dd>{role}</dd>
    </div>
  );
}

/** 公式ロゴ。ロゴの色が地の色に埋もれる（コントラスト 3:1 未満）ときは、形はそのままで文字色にする */
function Logo({ icon, on }: { icon: SimpleIcon; on: boolean }) {
  const fill = !on && contrast(icon.hex, TILE) >= 3 ? `#${icon.hex}` : "currentColor";
  return (
    <svg viewBox="0 0 24 24" className="size-6" role="img" aria-label={icon.title}>
      <path d={icon.path} fill={fill} />
    </svg>
  );
}

/** タイルの地の色（index.css の --color-soft と同じ） */
const TILE = "f1f2f3";

function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [0, 2, 4].map((i) => {
      const v = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
