import { useEffect, useState } from "react";
import LightModeIcon from "@mui/icons-material/LightMode";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import "./ThemeSwitcher.css";

const ThemeSwitcher = ({ isMenuOpen }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark-theme");
      setIsDark(true);
    } else if (saved === "light") {
      document.documentElement.classList.remove("dark-theme");
      setIsDark(false);
    } else {
      localStorage.setItem("theme", "light");
      document.documentElement.classList.remove("dark-theme");
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    } else {
      root.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    }
    setIsDark(!isDark);
  };

  return (
    <label
      className={`theme-switcher-container flex-center ${
        isMenuOpen ? "menu-open" : ""
      }`}
    >
      <input
        className="theme-switcher-checkbox"
        type="checkbox"
        checked={isDark}
        onChange={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      />
      <span className="theme-switcher-light-mode">
        <LightModeIcon />
      </span>
      <span className="theme-switcher-dark-mode">
        <BedtimeIcon />
      </span>
      <span className="theme-switcher-toggle"></span>
    </label>
  );
};

export default ThemeSwitcher;
