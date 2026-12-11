import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "dark" | "light";
export type Desk = "comm" | "calc" | "field" | "ref";

type AppState = {
  theme: Theme;
  desk: Desk;
  panes: Record<Desk, string>;
  setTheme: (t: Theme) => void;
  setDesk: (d: Desk) => void;
  setPane: (id: string) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      desk: "comm",
      panes: { comm: "modbus", calc: "signal", field: "io", ref: "wire" },
      setTheme: (theme) => {
        document.documentElement.dataset.theme = theme;
        set({ theme });
      },
      setDesk: (desk) => set({ desk }),
      setPane: (id) => {
        const desk = get().desk;
        set({ panes: { ...get().panes, [desk]: id } });
      },
    }),
    {
      name: "opencab-store",
      partialize: (s) => ({
        theme: s.theme,
        desk: s.desk,
        panes: s.panes,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        if (state.theme) document.documentElement.dataset.theme = state.theme;
        if (!state.panes) {
          state.panes = { comm: "modbus", calc: "signal", field: "io", ref: "wire" };
        }
        if (!state.desk) state.desk = "comm";
      },
    },
  ),
);
