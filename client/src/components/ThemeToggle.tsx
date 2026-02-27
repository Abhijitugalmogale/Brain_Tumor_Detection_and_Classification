import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

interface Props {
  theme: "dark" | "light";
  setTheme: (value: "dark" | "light") => void;
}

const ThemeToggle = ({ theme, setTheme }: Props) => {
  const isDark = theme === "dark";

  return (
    <div
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative w-14 h-8 cursor-pointer"
    >
      <div
        className={`absolute inset-0 rounded-full transition-colors duration-500 ${
          isDark ? "bg-[#1E293B]" : "bg-gray-200"
        }`}
      />

      <motion.div
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={`absolute top-1 w-6 h-6 rounded-full flex items-center justify-center shadow-md ${
          isDark ? "left-7 bg-yellow-400" : "left-1 bg-white"
        }`}
      >
        {isDark ? (
          <Moon className="w-3 h-3 text-white" />
        ) : (
          <Sun className="w-3 h-3 text-yellow-500" />
        )}
      </motion.div>
    </div>
  );
};

export default ThemeToggle;