import type { ReactNode } from "react";
import { useAppStore } from "../app/store";

type Props = {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function ToolShell({ id, title, subtitle, children }: Props) {
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const starred = favorites.includes(id);

  return (
    <div className="tool-shell">
      <header className="tool-header">
        <div>
          <h1>{title}</h1>
          {subtitle ? <p className="tool-sub">{subtitle}</p> : null}
        </div>
        <button
          type="button"
          className={`star-btn ${starred ? "on" : ""}`}
          onClick={() => toggleFavorite(id)}
          title={starred ? "取消收藏" : "收藏到首页"}
        >
          {starred ? "★ 已收藏" : "☆ 收藏"}
        </button>
      </header>
      <div className="tool-body">{children}</div>
    </div>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function ResultCard({
  title,
  value,
  hint,
}: {
  title: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="result-card">
      <div className="result-title">{title}</div>
      <div className="result-value">{value}</div>
      {hint ? <div className="result-hint">{hint}</div> : null}
    </div>
  );
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    /* ignore */
  }
}
