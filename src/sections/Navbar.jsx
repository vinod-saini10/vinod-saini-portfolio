import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { navLinks } from "../utils/constants";
import logoImg from "../assets/logo.svg";

/**
 * Navbar — Refactored for multi-page routing with logo
 */
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  // Sync theme with document class and localStorage
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const [downloading, setDownloading] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const handleDownload = (e) => {
    e.preventDefault();
    if (downloading) return;

    setDownloading(true);
    let count = 3;
    setCountdown(count);

    const timer = setInterval(() => {
      count -= 1;
      setCountdown(count);
      if (count === 0) {
        clearInterval(timer);
        // Trigger download
        const link = document.createElement("a");
        link.href = "/vinod_resume.pdf";
        link.download = "Vinod_Saini_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Reset state after a small delay
        setTimeout(() => {
          setDownloading(false);
          setCountdown(3);
        }, 1000);
      }
    }, 1000);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm z-50 shadow-md transition-colors duration-500">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center hover:opacity-80 transition-opacity"
        >
          <img src={logoImg} alt="Logo" className="h-10 w-auto" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <NavLink
              key={link}
              to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
              className={({ isActive }) =>
                `nav-item font-medium transition-all duration-300 relative group pb-1 ${
                  isActive
                    ? "text-primary dark:text-blue-400"
                    : "text-gray-800 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-primary dark:bg-blue-400 transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                  ></span>
                </>
              )}
            </NavLink>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-yellow-400 hover:scale-110 transition-all shadow-sm"
            aria-label="Toggle theme"
          >
            <i
              className={isDark ? "ri-sun-line ri-lg" : "ri-moon-line ri-lg"}
            ></i>
          </button>

          {/* Resume Button with 3s delay */}
          <button
            onClick={handleDownload}
            disabled={downloading}
            className={`px-6 py-2 rounded-button font-medium shadow-lg transition-all whitespace-nowrap button-3d group relative overflow-hidden ${
              downloading
                ? "bg-gray-400 cursor-wait"
                : "bg-primary text-white hover:shadow-xl"
            }`}
          >
            <span className="relative z-10">
              {downloading
                ? `Downloading in ${countdown}s...`
                : "Download Resume"}
            </span>
            {!downloading && (
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary -z-0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            )}
          </button>
        </div>

        {/* Hamburger Icon (mobile) */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <i
            className={`${mobileOpen ? "ri-close-line" : "ri-menu-line"} ri-lg text-2xl text-gray-800 dark:text-gray-200`}
          ></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden flex flex-col items-start space-y-4 px-6 pb-4 bg-white dark:bg-slate-900 shadow-md transition-colors border-t dark:border-slate-800">
          {navLinks.map((link) => (
            <NavLink
              key={link}
              to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `nav-item font-medium w-full text-left transition-all duration-300 py-2 ${
                  isActive
                    ? "text-primary dark:text-blue-400 font-bold border-l-4 border-primary dark:border-blue-400 pl-3"
                    : "text-gray-800 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 pl-3"
                }`
              }
            >
              {link}
            </NavLink>
          ))}

          {/* Mobile Theme Toggle */}
          <div className="flex items-center justify-between w-full py-2">
            <span className="text-gray-800 dark:text-gray-200 font-medium">
              Appearance
            </span>
            <button
              onClick={toggleTheme}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-yellow-400"
            >
              <i className={isDark ? "ri-sun-line" : "ri-moon-line"}></i>
            </button>
          </div>

          <button
            onClick={handleDownload}
            disabled={downloading}
            className={`px-6 py-2 rounded-button font-medium shadow-lg transition-all whitespace-nowrap button-3d w-full text-center relative overflow-hidden ${
              downloading ? "bg-gray-400" : "bg-primary text-white"
            }`}
          >
            <span className="relative z-10">
              {downloading
                ? `Downloading in ${countdown}s...`
                : "Download Resume"}
            </span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
