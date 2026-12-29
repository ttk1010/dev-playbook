import { build } from "./stack";

// github.io では複数のアプリが同じ保存場所を共有するので、アプリ名を付けて混ざらないようにする
const scoped = (key: string) => `${build.app}:${key}`;

/** 端末のブラウザに保存する。使えない環境（プライベートブラウズなど）では初期値で動く。 */
export function load<T>(key: string, fallback: T, isValid: (value: unknown) => value is T): T {
  try {
    const raw = localStorage.getItem(scoped(key));
    if (raw === null) return fallback;
    const value: unknown = JSON.parse(raw);
    return isValid(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

/** 保存できたら true。false のときは、保存されていないことを画面で伝える。 */
export function save(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(scoped(key), JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
