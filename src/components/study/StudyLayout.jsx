"use client";

import StudyLeftSideBar from "@/components/study/StudyLeftSideBar";
import StudyRightSideBar from "@/components/study/StudyRightSideBar";
import TopUtilityBar from "@/components/study/TopUtilityBar";
import { useArticle } from "@/context/ArticleContext";

export default function StudyLayout({ children }) {
  const {
    isReadingMode,
    leftSidebarOpen,
    setLeftSidebarOpen,
    rightSidebarOpen,
    setRightSidebarOpen,
  } = useArticle();


  return (
    <div className="relative min-h-screen text-neutral-200">
      {/* Background */}
      <div
        className="fixed inset-0 -z-30 bg-cover bg-center"
        style={{ backgroundImage: "url('/study-bg3.png')" }}
      />

      
      {/* Dark readability veil */}
<div className="pointer-events-none fixed inset-0 -z-10 
  bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_40%)]" 
/>

      {/* Warm focus glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
  {/* Main light (follows scroll via JS later) */}
  <div
    id="scroll-glow"
    className="absolute w-[700px] h-[700px] rounded-full
    bg-[radial-gradient(circle,rgba(255,200,80,0.45)_0%,rgba(245,158,11,0.25)_35%,rgba(245,158,11,0.12)_55%,transparent_75%)]
    blur-3xl transition-transform duration-300 ease-out"
    style={{
      top: "30%",
      left: "50%",
      transform: "translate(-60%, -60%)",
    }}
  />

  {/* Secondary ambient glow */}
  <div
    className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(251,146,60,0.12),transparent_60%)]"
  />
</div>

      <TopUtilityBar />

      <div className="flex">
        {!isReadingMode && <StudyLeftSideBar />}

        
        <main
          className={`mx-auto flex-1 py-6 transition-all duration-500 md:py-8 ${
            isReadingMode ? "max-w-6xl text-[18px]" : "max-w-5xl"
          }`}
        >
          {children}
        </main>
        

 {!isReadingMode && <StudyRightSideBar />}
      </div>

    {!isReadingMode && leftSidebarOpen && (
  <MobileDrawer side="left" onClose={() => setLeftSidebarOpen(false)}>
    <StudyLeftSideBar mobile />
  </MobileDrawer>
)}

{!isReadingMode && rightSidebarOpen && (
  <MobileDrawer side="right" onClose={() => setRightSidebarOpen(false)}>
    <StudyRightSideBar mobile />
  </MobileDrawer>
)}
      
    </div>
  );
}

function MobileDrawer({ side = "left", onClose, children }) {
  return (
    <div className="fixed inset-0 z-[99999] xl:hidden">
      {/* Overlay */}
      <button
        type="button"
        aria-label="Close sidebar"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Drawer panel */}
      <aside
        className={`
          absolute top-0 h-dvh overflow-hidden
          bg-[#080604]/98 shadow-[0_25px_90px_rgba(0,0,0,0.75)]
          backdrop-blur-xl
          ${side === "left" ? "left-0 border-r" : "right-0 border-l"}
          border-white/10
          w-[92vw] sm:w-[420px] md:w-[480px]
        `}
      >
        {/* Fixed drawer header */}
        <div className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-white/10 bg-[#080604]/95 px-4 backdrop-blur-xl">
          <p className="text-sm font-semibold text-amber-100">
            {side === "left" ? "Study Tools" : "Contents"}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-lg text-neutral-200 hover:bg-white/[0.12]"
          >
            ×
          </button>
        </div>

        {/* Scroll body */}
        <div className="h-[calc(100dvh-3.5rem)] overflow-y-auto p-4">
          {children}
        </div>
      </aside>
    </div>
  );
}