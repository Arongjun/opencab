import { useEffect } from "react";
import { useAppStore } from "./store";
import { TopBar } from "./TopBar";
import { DeskView, statusText } from "./Desks";

export function Layout() {
  const theme = useAppStore((s) => s.theme);
  const desk = useAppStore((s) => s.desk);
  const panes = useAppStore((s) => s.panes);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="app-shell">
      <TopBar />
      <DeskView />
      <footer className="statusbar">
        <span>{statusText(desk, panes[desk])}</span>
        <span>v0.1.4</span>
      </footer>
    </div>
  );
}
