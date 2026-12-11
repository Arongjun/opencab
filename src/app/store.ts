import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "dark" | "light";

type AppState = {
  theme: Theme;
  sidebarCollapsed: boolean;
  activeToolId: string | null;
  favorites: string[];
  recent: string[];
  search: string;
  setTheme: (t: Theme) => void;
  toggleSidebar: () => void;
  setSearch: (q: string) => void;
  openTool: (id: string) => void;
  goHome: () => void;
  toggleFavorite: (id: string) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      sidebarCollapsed: false,
      activeToolId: null,
      favorites: ["signal-4-20", "io-checkout", "modbus-frame"],
      recent: [],
      search: "",
      setTheme: (theme) => {
        document.documentElement.dataset.theme = theme;
        set({ theme });
      },
      toggleSidebar: () =>
        set({ sidebarCollapsed: !get().sidebarCollapsed }),
      setSearch: (search) => set({ search }),
      openTool: (id) => {
        const recent = [id, ...get().recent.filter((x) => x !== id)].slice(0, 12);
        set({ activeToolId: id, recent, search: "" });
      },
      goHome: () => set({ activeToolId: null, search: "" }),
      toggleFavorite: (id) => {
        const fav = get().favorites;
        set({
          favorites: fav.includes(id)
            ? fav.filter((x) => x !== id)
            : [...fav, id],
        });
      },
    }),
    {
      name: "opencab-store",
      partialize: (s) => ({
        theme: s.theme,
        favorites: s.favorites,
        recent: s.recent,
        sidebarCollapsed: s.sidebarCollapsed,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.theme) {
          document.documentElement.dataset.theme = state.theme;
        }
      },
    },
  ),
);
