'use client'

import React, { useEffect, useRef, useState } from "react";
//import { Link, NavLink, useNavigate } from "react-router-dom";
//import { FiMenu, FiX, FiSearch, FiBell, FiUser, FiLogOut } from "react-icons/fi";
//import { motion, AnimatePresence } from "framer-motion";

/**
 * Glassy Navbar with:
 * - glass background
 * - topics dropdown (animated)
 * - full-screen search modal (auto-suggest)
 * - avatar dropdown (profile / logout)
 * - mobile menu
 *
 * Notes:
 * - For search suggestions I use a small sampleSuggestions array below.
 *   Replace `SAMPLE_*` arrays with imports from your data/ files when available.
 */

const SAMPLE_TOPICS = [
  { id: "power-grid", label: "Power Grid", path: "/topics/power-grid" },
  { id: "machines", label: "Electrical Machines", path: "/topics/machines" },
  { id: "vectors", label: "Vectors & Phasors", path: "/topics/vectors" },
  { id: "electronics", label: "Circuits & Electronics", path: "/topics/circuits" },
  { id: "renewable", label: "Renewable Energy", path: "/topics/renewables" },
];

const SAMPLE_ARTICLES = [
  { id: "a1", label: "Understanding Transformer EMF", path: "/articles/transformer-emf" },
  { id: "a2", label: "Power Factor Explained", path: "/articles/power-factor" },
  { id: "a3", label: "Induction Motor Basics", path: "/articles/induction-motor" },
];

const SAMPLE_VIDEOS = [
  { id: "v1", label: "DC Motor Demo", path: "/videos/dc-motor-demo" },
  { id: "v2", label: "Transformer Animation", path: "/videos/transformer-anim" },
];

const dropdownAnim = { hidden: { opacity: 0, y: -8 }, visible: { opacity: 1, y: 0 } };
const slideAnim = { hidden: { x: "100%" }, visible: { x: 0 } };

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  // Combine suggestion sources; in production replace with imports from /data
  const suggestions = [
    ...SAMPLE_TOPICS.map((t) => ({ ...t, type: "topic" })),
    ...SAMPLE_ARTICLES.map((a) => ({ ...a, type: "article" })),
    ...SAMPLE_VIDEOS.map((v) => ({ ...v, type: "video" })),
  ];

  useEffect(() => {
    if (!searchOpen) {
      setQuery("");
      setResults([]);
      setActiveIndex(0);
    } else {
      // focus the input when modal opens
      setTimeout(() => searchInputRef.current?.focus(), 80);
    }
  }, [searchOpen]);

  // filter suggestions based on query
  useEffect(() => {
    if (!query) {
      setResults([]);
      setActiveIndex(0);
      return;
    }
    const q = query.trim().toLowerCase();
    const filtered = suggestions
      .filter((s) => s.label.toLowerCase().includes(q))
      .slice(0, 8); // limit
    setResults(filtered);
    setActiveIndex(0);
  }, [query]);

  // keyboard navigation inside search modal
  useEffect(() => {
    if (!searchOpen) return;
    const handler = (e) => {
      if (e.key === "ArrowDown") {
        setActiveIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
      } else if (e.key === "ArrowUp") {
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        if (results[activeIndex]) {
          navigate(results[activeIndex].path);
          setSearchOpen(false);
        }
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [searchOpen, results, activeIndex, navigate]);

  const handleSuggestionClick = (item) => {
    navigate(item.path);
    setSearchOpen(false);
  };

  const closeAll = () => {
    setMobileOpen(false);
    setTopicsOpen(false);
    setAvatarOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50">
        <div className="backdrop-blur-lg bg-white/10 dark:bg-slate-900/30 border border-white/10 dark:border-slate-700/40">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between h-28">
            {/* logo */}
            <div className="flex items-center gap-4">
              <Link to="/" className="text-2xl font-extrabold text-emerald-400">
                TechFlow
              </Link>
            </div>

            {/* desktop menu */}
            <nav className="hidden md:flex items-center gap-6">
              <NavLinkItem to="/" label="Home" />
              
              {/* topics dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setTopicsOpen((s) => !s);
                    setAvatarOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded hover:bg-white/5"
                  aria-expanded={topicsOpen}
                >
                  Topics <ChevronSmall />
                </button>

                <AnimatePresence>
                  {topicsOpen && (
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={dropdownAnim}
                      transition={{ duration: 0.16 }}
                      className="absolute top-full left-0 mt-2 w-64 bg-white/90 dark:bg-slate-800/90 shadow-lg rounded-lg border border-white/10"
                    >
                      <div className="p-3">
                        <Link to="/topics/electrical-engineering" onClick={() => setTopicsOpen(false)} className="block px-3 py-2 rounded hover:bg-black/5">Electrical Engineering</Link>
                        <Link to="/topics/electrical-software" onClick={() => setTopicsOpen(false)} className="block px-3 py-2 rounded hover:bg-black/5">Electrical Software</Link>
                        <Link to="/topics/general-engineering-foundation" onClick={() => setTopicsOpen(false)} className="block px-3 py-2 rounded hover:bg-black/5">General Engineering Foundation</Link>
                        <Link to="/topics/post-utme" onClick={() => setTopicsOpen(false)} className="block px-3 py-2 rounded hover:bg-black/5">Post UTME</Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLinkItem to="/scholarships" label="Scholarship Update" />
              <NavLinkItem to="/community" label="Community Chat" />
              <NavLinkItem to="/about" label="About" />
              <NavLinkItem to="/contact" label="Contact" />
            </nav>

            {/* right side (desktop) */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => {
                  setSearchOpen(true);
                  closeAll();
                }}
                aria-label="Open search"
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10"
              >
                <FiSearch size={18} />
                <span className="text-sm">Search</span>
              </button>

              <div className="relative">
                <button
                  onClick={() => {
                    setAvatarOpen((s) => !s);
                    setTopicsOpen(false);
                  }}
                  className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-white/5"
                >
                  <img
                    src="/assets/avatar.jpg"
                    alt="avatar"
                    className="w-9 h-9 rounded-full object-cover border border-white/20"
                  />
                </button>

                <AnimatePresence>
                  {avatarOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-44 bg-white/90 dark:bg-slate-800/90 rounded-lg shadow-lg border border-white/10"
                    >
                      <div className="p-3">
                        <Link to="/profile" className="flex items-center gap-3 px-2 py-2 rounded hover:bg-black/5">
                          <FiUser /> <span>Profile</span>
                        </Link>
                        <Link to="/settings" className="block px-2 py-2 rounded hover:bg-black/5">Settings</Link>
                        <button className="w-full flex items-center gap-2 px-2 py-2 rounded hover:bg-black/5 text-left">
                          <FiBell /> Notifications
                        </button>
                        <div className="mt-2 border-t border-white/10 pt-2">
                          <button className="w-full text-left px-2 py-2 rounded hover:bg-black/5 flex items-center gap-2">
                            <FiLogOut /> Logout
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* mobile menu button */}
            <div className="md:hidden flex items-center gap-3">
              <button
                onClick={() => {
                  setSearchOpen(true);
                  closeAll();
                }}
                className="p-2 rounded-md bg-white/5"
                aria-label="Open search"
              >
                <FiSearch size={18} />
              </button>

              <button
                onClick={() => {
                  setMobileOpen((s) => !s);
                  closeAll();
                }}
                aria-label="Toggle menu"
                className="p-2 rounded-md bg-white/5"
              >
                {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE PANEL */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setMobileOpen(false)}
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26 }}
              className="fixed right-0 top-0 h-full w-[320px] bg-white/90 dark:bg-slate-900/95 shadow-2xl z-50 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <Link to="/" className="text-xl font-bold text-emerald-400" onClick={() => setMobileOpen(false)}>TechFlow</Link>
                <button onClick={() => setMobileOpen(false)}><FiX /></button>
              </div>

              <nav className="flex flex-col gap-3">
                <Link to="/" onClick={() => setMobileOpen(false)} className="py-2">Home</Link>

                <div>
                  <button onClick={() => setTopicsOpen((s) => !s)} className="flex items-center gap-2 py-2 w-full">Topics <ChevronSmall /></button>

                  {topicsOpen && (
                    <div className="pl-4 mt-2 flex flex-col gap-2">
                      <Link to="/topics/electrical-engineering" onClick={() => setMobileOpen(false)}>Electrical Engineering</Link>
                      <Link to="/topics/electrical-software" onClick={() => setMobileOpen(false)}>Electrical Software</Link>
                      <Link to="/topics/general-engineering-foundation" onClick={() => setMobileOpen(false)}>General Engineering Foundation</Link>
                      <Link to="/topics/post-utme" onClick={() => setMobileOpen(false)}>Post UTME</Link>
                    </div>
                  )}
                </div>

                <Link to="/scholarships" onClick={() => setMobileOpen(false)}>Scholarship Update</Link>
                <Link to="/community" onClick={() => setMobileOpen(false)}>Community Chat</Link>
                <Link to="/about" onClick={() => setMobileOpen(false)}>About</Link>
                <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* SEARCH MODAL (full-screen) */}
      <AnimatePresence>
        {searchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="fixed inset-0 bg-black z-50"
              onClick={() => setSearchOpen(false)}
            />

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-x-6 top-12 z-50 mx-auto max-w-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg rounded-xl shadow-2xl p-5"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center gap-3">
                <FiSearch size={22} />
                <input
                  ref={searchInputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search topics, articles, videos..."
                  className="flex-grow bg-transparent outline-none text-lg"
                />
                <button onClick={() => setSearchOpen(false)} className="px-3 py-1 rounded bg-black/5">Esc</button>
              </div>

              {/* suggestions */}
              <div className="mt-4 max-h-64 overflow-auto">
                {query ? (
                  results.length ? (
                    <ul>
                      {results.map((r, i) => (
                        <li
                          key={r.id}
                          onClick={() => handleSuggestionClick(r)}
                          className={`p-3 rounded cursor-pointer ${i === activeIndex ? "bg-emerald-50 dark:bg-slate-800/60" : "hover:bg-gray-50 dark:hover:bg-slate-800/40"}`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="text-sm font-semibold">{r.label}</div>
                              <div className="text-xs text-gray-500">{r.type}</div>
                            </div>
                            <div className="text-xs text-gray-400">{r.path}</div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 text-sm text-gray-500">No results. Try different keywords.</div>
                  )
                ) : (
                  <>
                    <div className="text-sm text-gray-600 mb-2">Popular</div>
                    <div className="grid grid-cols-2 gap-2">
                      {SAMPLE_TOPICS.slice(0, 4).map((t) => (
                        <button
                          key={t.id}
                          onClick={() => {
                            navigate(t.path);
                            setSearchOpen(false);
                          }}
                          className="px-3 py-2 bg-white/50 rounded border"
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- small helper components ---------- */
function NavLinkItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive ? "text-emerald-400 font-semibold" : "text-gray-100/90 hover:text-emerald-400 transition"
      }
    >
      {label}
    </NavLink>
  );
}

function ChevronSmall() {
  return (
    <svg width="12" height="12" viewBox="0 0 20 20" fill="none" className="inline-block">
      <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
