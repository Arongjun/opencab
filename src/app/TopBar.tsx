import { useAppStore, type Desk } from "./store";

const DESKS: { id: Desk; label: string }[] = [
  { id: "comm", label: "通讯" },
  { id: "calc", label: "计算" },
  { id: "field", label: "现场" },
  { id: "ref", label: "速查" },
];

export function TopBar() {
  const desk = useAppStore((s) => s.desk);
  const setDesk = useAppStore((s) => s.setDesk);
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);

  return (
    <header className="topbar">
      <div className="brand-name">开柜</div>
      <nav className="desk-tabs">
        {DESKS.map((d) => (
          <button
            key={d.id}
            type="button"
            className={desk === d.id ? "on" : ""}
            onClick={() => setDesk(d.id)}
          >
            {d.label}
          </button>
        ))}
      </nav>
      <button type="button" className="ghost" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        {theme === "dark" ? "浅色" : "深色"}
      </button>
    </header>
  );
}
