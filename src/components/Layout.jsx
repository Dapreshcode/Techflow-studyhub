import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun, Search } from "lucide-react";
import { ThemeContext } from "../context/ThemeContext";

export default function Layout({ children }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`min-h-screen transition-colors duration-300 
      ${theme === "dark" ? "bg-[#0A0F1C] text-white" : "bg-white text-black"}`}
    >

      {/* NAVBAR */}
      <header className={`
        flex items-center justify-between px-6 py-4 border-b 
        ${theme === "dark" ? "border-white/10" : "border-black/10"}
      `}>
        <Link
          to="/"
          className={`text-2xl font-bold tracking-wide ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
        >
          TechFlow<span className="text-purple-500">.</span>
        </Link>

        {/* SEARCH BAR */}
        <div
          className={`
            flex items-center gap-2 px-4 py-2 rounded-xl w-72
            ${theme === "dark" ? "bg-white/10" : "bg-black/10 text-black"}
          `}
        >
          <Search size={18} />
          <input
            type="text"
            placeholder="Search articles..."
            className={`bg-transparent outline-none w-full 
              ${theme === "dark" ? "text-white" : "text-black"}
            `}
          />
        </div>

        {/* THEME TOGGLE */}
        <button
          onClick={toggleTheme}
          className={`
            p-2 rounded-full transition
            ${theme === "dark" ? "bg-white/10 hover:bg-white/20" : "bg-black/10 hover:bg-black/20"}
          `}
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      {/* PAGE CONTENT */}
      <main className="px-6 py-6">{children}</main>
    </div>
  );
}
