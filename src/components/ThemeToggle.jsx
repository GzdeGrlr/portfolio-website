import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    document.querySelector('meta[name="theme-color"]').content = dark ? "#121110" : "#fffcf7";
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // The current page can still switch themes when storage is disabled.
    }
  }

  return (
    <button className="icon theme" onClick={toggle}>
      <span className="light-only"><FiMoon /><span className="sr-only">Switch to dark mode</span></span>
      <span className="dark-only"><FiSun /><span className="sr-only">Switch to light mode</span></span>
    </button>
  );
}
