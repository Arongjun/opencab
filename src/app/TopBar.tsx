import { useAppStore } from "./store";

export function TopBar() {
  const search = useAppStore((s) => s.search);
  const setSearch = useAppStore((s) => s.setSearch);
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);
  const goHome = useAppStore((s) => s.goHome);
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);

  return (
    <header className="topbar">
      <div className="brand" onClick={goHome} role="button" tabIndex={0}>
        <button
          type="button"
          className="ghost icon-btn"
          onClick={(e) => {
            e.stopPropagation();
            toggleSidebar();
          }}
          title="折叠导航"
        >
          ☰
        </button>
        <div className="brand-text">
          <div className="brand-name">开柜</div>
        </div>
      </div>
      <div className="search-wrap">
        <input
          className="search-input"
          placeholder="搜索工具：4-20、Modbus、对点、电缆…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="top-actions">
        <button
          type="button"
          className="ghost"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "浅色" : "深色"}
        </button>
        <span className="ver">v0.1.3</span>
      </div>
    </header>
  );
}
