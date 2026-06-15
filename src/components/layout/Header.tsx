import { useThemeStore } from "../../store/themeStore";
import { useUIStore } from "../../store/uiStore";
import { motion } from "framer-motion";

const Header = () => {
  const { isDark, toggleTheme } = useThemeStore();
  const { toggleSidebar } = useUIStore();

  return (
    <header className="lg:ml-64 h-16 bg-white dark:bg-gray-800 shadow flex items-center justify-between px-6 transition-colors">
      <div className="flex items-center gap-3">
        <button onClick={toggleSidebar} className="lg:hidden text-gray-700 dark:text-white text-2xl">
          ☰
        </button>
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="text-xl font-semibold text-gray-800 dark:text-white"
        >
          Dashboard Overview
        </motion.h2>
      </div>
      <div className="flex items-center gap-4">
        <motion.button
          onClick={toggleTheme}
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          className="px-3 py-1 rounded-lg border dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          {isDark ? "☀️" : "🌙"}
        </motion.button>
        <span className="hidden sm:inline text-gray-600 dark:text-gray-300">Welcome, Eman</span>
        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
          E
        </div>
      </div>
    </header>
  );
};

export default Header;