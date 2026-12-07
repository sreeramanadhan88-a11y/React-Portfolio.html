
import { useEffect, useState } from "react";
import {
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
} from "react-icons/fi";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  // Load saved theme
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "dark";
  });

  const close = () => setOpen(false);

  // Apply theme to the entire application
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Switch theme
  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">

        {/* Logo */}
        <a
          href="#home"
          onClick={close}
          className="text-xl font-bold text-white"
        >
          Sree<span className="text-purple-500">.</span>Ram
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                className="text-sm text-zinc-400 transition hover:text-white"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>

        {/* Theme Toggle and Mobile Menu */}
        <div className="flex items-center gap-3">

          {/* Stylish Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            title={
              theme === "dark"
                ? "Light Theme"
                : "Dark Theme"
            }
            className="group relative flex h-10 w-[76px] items-center rounded-full border border-purple-500/30 bg-zinc-900 p-1 shadow-inner shadow-purple-500/10 transition-all duration-300 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/20"
          >
            {/* Sliding Background */}
            <span
              className={`absolute top-1 h-8 w-8 rounded-full bg-purple-600 shadow-md shadow-purple-500/30 transition-all duration-300 ${
                theme === "dark" ? "left-1" : "left-[42px]"
              }`}
            />

            {/* Moon Icon */}
            <span
              className={`relative z-10 flex h-8 w-8 items-center justify-center transition-colors duration-300 ${
                theme === "dark"
                  ? "text-white"
                  : "text-zinc-500"
              }`}
            >
              <FiMoon size={17} />
            </span>

            {/* Sun Icon */}
            <span
              className={`relative z-10 flex h-8 w-8 items-center justify-center transition-colors duration-300 ${
                theme === "light"
                  ? "text-white"
                  : "text-zinc-500"
              }`}
            >
              <FiSun size={17} />
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-2xl text-white transition hover:bg-white/10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>

        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <ul className="border-t border-white/10 bg-zinc-950 px-6 py-4 md:hidden">
          {NAV_LINKS.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                onClick={close}
                className="block rounded-md px-3 py-3 text-zinc-300 transition hover:bg-white/5 hover:text-white"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export default Navbar;
