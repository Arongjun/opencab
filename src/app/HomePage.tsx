import { findTool, TOOLS } from "../tools/registry";
import { useAppStore } from "./store";

const QUICK = [
  "signal-4-20",
  "io-checkout",
  "modbus-frame",
  "serial-port",
  "loop-check",
  "about",
];

export function HomePage() {
  const favorites = useAppStore((s) => s.favorites);
  const recent = useAppStore((s) => s.recent);
  const openTool = useAppStore((s) => s.openTool);

  const favTools = favorites.map(findTool).filter(Boolean);
  const recentTools = recent.map(findTool).filter(Boolean);

  return (
    <div className="home">
      <header className="home-slim">
        <div>
          <p className="eyebrow">开柜 OpenCab</p>
          <h1>现场工具台</h1>
          <p>先选要用的工具。Modbus 主站支持 TCP / RTU 轮询、改寄存器、翻线圈。</p>
        </div>
      </header>

      <section className="home-section">
        <h2>现场快速入口</h2>
        <div className="card-grid">
          {QUICK.map((id) => {
            const t = findTool(id);
            if (!t) return null;
            return (
              <button
                key={id}
                type="button"
                className="tool-card accented"
                onClick={() => openTool(id)}
              >
                <span className="tag">{t.category}</span>
                <strong>{t.name}</strong>
                <span className="muted">{t.blurb}</span>
              </button>
            );
          })}
        </div>
      </section>

      {favTools.length > 0 ? (
        <section className="home-section">
          <h2>我的收藏</h2>
          <div className="card-grid">
            {favTools.map((t) =>
              t ? (
                <button
                  key={t.id}
                  type="button"
                  className="tool-card"
                  onClick={() => openTool(t.id)}
                >
                  <span className="tag">{t.category}</span>
                  <strong>{t.name}</strong>
                  <span className="muted">{t.blurb}</span>
                </button>
              ) : null,
            )}
          </div>
        </section>
      ) : null}

      {recentTools.length > 0 ? (
        <section className="home-section">
          <h2>最近打开</h2>
          <div className="card-grid">
            {recentTools.map((t) =>
              t ? (
                <button
                  key={t.id}
                  type="button"
                  className="tool-card"
                  onClick={() => openTool(t.id)}
                >
                  <span className="tag">{t.category}</span>
                  <strong>{t.name}</strong>
                  <span className="muted">{t.blurb}</span>
                </button>
              ) : null,
            )}
          </div>
        </section>
      ) : null}

      <section className="home-section">
        <h2>全部工具（{TOOLS.length}）</h2>
        <div className="card-grid">
          {TOOLS.map((t) => (
            <button
              key={t.id}
              type="button"
              className="tool-card"
              onClick={() => openTool(t.id)}
            >
              <span className="tag">{t.category}</span>
              <strong>{t.name}</strong>
              <span className="muted">{t.blurb}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
