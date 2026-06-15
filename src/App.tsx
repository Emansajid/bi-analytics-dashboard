import { useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import { useThemeStore } from "./store/themeStore";

function App() {
  const isDark = useThemeStore((state) => state.isDark);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return <Dashboard />;
}

export default App;