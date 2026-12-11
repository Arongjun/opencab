import { ToolShell } from "../components/ToolShell";

export function Placeholder({
  id,
  title,
  subtitle,
  points,
}: {
  id: string;
  title: string;
  subtitle: string;
  points: string[];
}) {
  return (
    <ToolShell id={id} title={title} subtitle={subtitle}>
      <div className="panel">
        <p className="muted">功能骨架已就位，欢迎 PR 充实内容。</p>
        <ul className="bullet-list">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </ToolShell>
  );
}
