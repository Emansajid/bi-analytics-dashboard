import { create } from "zustand";

interface ThemeState {
  isDark: boolean;
  toggleTheme: () => void;
}

const getInitialTheme = (): boolean => {
  const saved = localStorage.getItem("theme");
  if (saved) return saved === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  isDark: getInitialTheme(),
  toggleTheme: () => {
    const newValue = !get().isDark;
    localStorage.setItem("theme", newValue ? "dark" : "light");
    set({ isDark: newValue });
  },
}));