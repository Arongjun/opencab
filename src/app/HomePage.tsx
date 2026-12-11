import { CATEGORIES, findTool, toolsByCategory } from "../tools/registry";
import { useAppStore } from "./store";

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
          <h1>开柜</h1>
          <p>选一个工具开始。收藏和最近使用会记在这台电脑上。</p>
        </div>
      </header>

      {favTools.length > 0 ? (
        <section className="home-section">
          <h2>收藏</h2>
          <div className="row-list">
            {favTools.map((t) =>
              t ? (
                <button key={t.id} type="button" className="row-item" onClick={() => openTool(t.id)}>
                  <strong>{t.name}</strong>
                  <span>{t.blurb}</span>
                </button>
              ) : null,
            )}
          </div>
        </section>
      ) : null}

      {recentTools.length > 0 ? (
        <section className="home-section">
          <h2>最近</h2>
          <div className="row-list">
            {recentTools.map((t) =>
              t ? (
                <button key={t.id} type="button" className="row-item" onClick={() => openTool(t.id)}>
                  <strong>{t.name}</strong>
                  <span>{t.blurb}</span>
                </button>
              ) : null,
            )}
          </div>
        </section>
      ) : null}

      {CATEGORIES.map((cat) => {
        const list = toolsByCategory(cat);
        if (!list.length) return null;
        return (
          <section key={cat} className="home-section">
            <h2>{cat}</h2>
            <div className="row-list">
              {list.map((t) => (
                <button key={t.id} type="button" className="row-item" onClick={() => openTool(t.id)}>
                  <strong>{t.name}</strong>
                  <span>{t.blurb}</span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
