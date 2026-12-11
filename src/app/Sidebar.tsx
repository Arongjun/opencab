import { CATEGORIES, toolsByCategory } from "../tools/registry";
import { useAppStore } from "./store";

export function Sidebar() {
  const active = useAppStore((s) => s.activeToolId);
  const openTool = useAppStore((s) => s.openTool);
  const goHome = useAppStore((s) => s.goHome);
  const collapsed = useAppStore((s) => s.sidebarCollapsed);

  return (
    <aside className={`sidebar ${collapsed ? "is-collapsed" : ""}`}>
      <button
        type="button"
        className={`nav-home ${active == null ? "active" : ""}`}
        onClick={goHome}
      >
        主页
      </button>
      {CATEGORIES.map((cat) => {
        const tools = toolsByCategory(cat);
        return (
          <div key={cat} className="nav-group">
            {!collapsed ? <div className="nav-label">{cat}</div> : null}
            {tools.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`nav-item ${active === t.id ? "active" : ""}`}
                title={t.name}
                onClick={() => openTool(t.id)}
              >
                {!collapsed ? <span>{t.name}</span> : <span className="nav-mini">{t.name.slice(0, 1)}</span>}
              </button>
            ))}
          </div>
        );
      })}
    </aside>
  );
}
