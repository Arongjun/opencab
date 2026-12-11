import { useEffect } from "react";
import { useAppStore } from "./store";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { HomePage } from "./HomePage";
import { renderTool, searchTools } from "../tools/registry";

export function Layout() {
  const theme = useAppStore((s) => s.theme);
  const activeToolId = useAppStore((s) => s.activeToolId);
  const search = useAppStore((s) => s.search);
  const openTool = useAppStore((s) => s.openTool);
  const collapsed = useAppStore((s) => s.sidebarCollapsed);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const searching = search.trim().length > 0;
  const hits = searching ? searchTools(search) : [];

  return (
    <div className={`app-shell ${collapsed ? "collapsed" : ""}`}>
      <TopBar />
      <div className="app-body">
        <Sidebar />
        <main className="app-main">
          {searching ? (
            <div className="search-results">
              <h2>搜索「{search}」</h2>
              {hits.length === 0 ? (
                <p className="muted">没有匹配的工具</p>
              ) : (
                <div className="card-grid">
                  {hits.map((t) => (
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
              )}
            </div>
          ) : activeToolId ? (
            renderTool(activeToolId)
          ) : (
            <HomePage />
          )}
        </main>
      </div>
    </div>
  );
}
