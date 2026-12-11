import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function ToolShell({ title, subtitle, children }: Props) {
  return (
    <div className="tool-shell">
      <header className="tool-header">
        <h1>{title}</h1>
        {subtitle ? <p className="tool-sub">{subtitle}</p> : null}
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
