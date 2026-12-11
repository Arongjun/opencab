import { POWER_COLORS, SIGNAL_NOTES } from "../data/wireColors";
import { ToolShell } from "../components/ToolShell";

export function WireColors() {
  return (
    <ToolShell
      id="wire-colors"
      title="线色 / 接线要点"
      subtitle="动力相序色标与信号线现场备忘"
    >
      <div className="grid-2">
        <div className="panel">
          <h3 className="panel-title">动力线色（常见）</h3>
          <ul className="color-list">
            {POWER_COLORS.map((c) => (
              <li key={c.name}>
                <span
                  className="swatch"
                  style={{ background: c.color }}
                  aria-hidden
                />
                <div>
                  <strong>{c.name}</strong>
                  <div className="muted">{c.usage}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="panel">
          <h3 className="panel-title">信号 / 通讯备忘</h3>
          <ul className="bullet-list">
            {SIGNAL_NOTES.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </ToolShell>
  );
}
