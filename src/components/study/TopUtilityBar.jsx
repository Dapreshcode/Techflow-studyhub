"use client";

import { Menu, ListChecks } from "lucide-react";
import { useArticle } from "@/context/ArticleContext";

export default function TopUtilityBar() {
  const {
    studyMode,
    setStudyMode,
    isReadingMode,
    setLeftSidebarOpen,
    setRightSidebarOpen,
  } = useArticle();

  const modes = [
    { id: "study", label: "Study" },
    { id: "reading", label: "Reading" },
    { id: "practice", label: "Practice" },
  ];

  

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-500 ${
        isReadingMode
          ? "border-white/10 bg-black/65"
          : "border-amber-900/30 bg-[#080604]/75"
      }`}
    >
      <div className="w-full flex min-h-14 max-w-[1800px] flex-col gap-3 px-3 py-3 md:px-5 lg:flex-row lg:items-center lg:justify-between lg:py-0">
        <div className="flex items-center justify-between gap-3">
          <button
  onClick={() => {
    console.log("OPEN LEFT");
    setLeftSidebarOpen(true);
  }}
  className="rounded-xl border border-white/10 bg-black/35 p-2 text-neutral-300 lg:hidden"
>
  <Menu size={18} />
</button>

          

          <p className="truncate text-xs text-neutral-400 sm:text-sm lg:max-w-[420px]">
            Electrical Engineering → Circuit Analysis →{" "}
            <span className="text-neutral-200">Statement of Ohm’s Law</span>
          </p>

         <button
  onClick={() => {
    console.log("OPEN RIGHT");
    setRightSidebarOpen(true);
  }}
  className="rounded-xl border border-white/10 bg-black/35 p-2 text-neutral-300 xl:hidden"
>
  <ListChecks size={18} />
</button>
        </div>

        <div className="flex items-center gap-3 lg:min-w-[260px]">
          <span className="hidden text-xs text-neutral-500 sm:block">35%</span>

          <div className="h-1.5 flex-1 rounded-full bg-neutral-800">
            <div className="h-full w-[35%] rounded-full bg-gradient-to-r from-emerald-500 via-amber-300 to-orange-400" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="grid flex-1 grid-cols-3 rounded-xl border border-white/10 bg-black/35 p-1 sm:flex sm:flex-none">
            {modes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setStudyMode(mode.id)}
                className={`rounded-lg px-3 py-1.5 text-xs transition sm:text-sm ${
                  studyMode === mode.id
                    ? "bg-amber-500/20 text-amber-200 shadow-[0_0_25px_rgba(245,158,11,0.15)]"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <button className="hidden rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-neutral-400 hover:text-neutral-200 sm:block">
            Theme
          </button>
        </div>
      </div>
    </header>
  );
}