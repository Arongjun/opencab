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
        <div className="logo-mark" aria-hidden>
          <svg viewBox="0 0 48 48" width="28" height="28">
            <rect x="6" y="8" width="22" height="32" rx="2" fill="currentColor" opacity="0.25" />
            <path
              d="M28 10h10a2 2 0 0 1 2 2v24a2 2 0 0 1-2 2H28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path
              d="M14 24h18"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="34" cy="24" r="2.5" fill="var(--accent)" />
          </svg>
        </div>
        <div className="brand-text">
          <div className="brand-name">开柜 OpenCab</div>
          <div className="brand-slogan">打开电柜，打开工具</div>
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
        <span className="ver">v0.1.0</span>
      </div>
    </header>
  );
}
