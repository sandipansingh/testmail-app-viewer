import { useState, useEffect } from "react";
import { getTheme, saveSettings } from "../utils/storage";

export const useTheme = () => {
  const [theme, setTheme] = useState<"light" | "dark">(getTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveSettings({ theme });
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return { theme, toggleTheme };
};
