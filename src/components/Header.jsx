import { useTheme } from "../context/ThemeContext";
import { Moon, Sun } from "lucide-react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold text-emerald-600 dark:text-emerald-300">
        📝 Note App
      </h1>
      <button
        onClick={toggleTheme}
        className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-700 hover:scale-105 transition-transform"
      >
        {theme === "light" ? (
          <Moon className="text-emerald-700" />
        ) : (
          <Sun className="text-yellow-300" />
        )}
      </button>
    </div>
  );
}
