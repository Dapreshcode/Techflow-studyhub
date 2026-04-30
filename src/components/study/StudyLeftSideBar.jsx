"use client";
import { useState } from "react";
import SavedSummariesPanel from "@/components/article/SavedSummariesPanel";
import { useArticle } from "@/context/ArticleContext";
import ImportantNotesPanel from "@/components/article/ImportantNotesPanel";

export default function StudyLeftSideBar({ mobile = false }) {
  const { articleId, summaryRefreshKey } = useArticle();
  console.log("LEFT SIDEBAR ARTICLE ID:", articleId);
  return (
<aside
  className={`
    flex flex-col gap-4
   ${mobile ? "flex w-full" : "hidden lg:flex w-[280px]"} w-[280px]"}
    border-r border-white/10
    bg-black/30
    backdrop-blur-xl
    ${
      mobile
        ? "h-auto overflow-visible border-r-0 bg-transparent p-0"
        : "sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto px-3 py-6"
    }
  `}
>
   {/* soft background texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(245,158,11,0.18),transparent_40%),radial-gradient(circle_at_90%_30%,rgba(120,53,15,0.18),transparent_40%)]" />
      
      {/* QUICK TOOLS */}
       <div className="border border-amber-600 rounded-lg bg-[#120c06]/55 p-4 backdrop-blur-md">
      <SidebarCard title="Quick Tools">
        <ToolItem label="Pomodoro Timer" hint="25 min focus session" />
        <ToolItem label="Ambient Sound" hint="Rain · Library · Silence" />
        <ToolItem label="Session Goal" hint="e.g. Finish this article" />

        {/* SCIENTIFIC CALCULATOR */}
        <div className="mt-3 rounded-md border border-neutral-800 bg-neutral-900/60 p-3">
          <p className="text-xs font-semibold text-neutral-300 mb-2">
            Scientific Calculator
          </p>

          <div className="rounded bg-black/40 text-right text-sm text-neutral-200 px-2 py-1 mb-2">
            0
          </div>

          <div className="grid grid-cols-4 gap-1 text-xs text-neutral-300">
            {["7","8","9","÷","4","5","6","×","1","2","3","−","0",".","=","+"].map(
              (key) => (
                <button
                  key={key}
                  className="rounded bg-neutral-800/60 hover:bg-neutral-700 py-1"
                >
                  {key}
                </button>
              )
            )}
          </div>

          <p className="mt-2 text-[10px] text-neutral-500">
            Calculator logic coming soon
          </p>
        </div>
      </SidebarCard>
      </div>

      {/* NOTES */}
       <div className="border border-amber-600 rounded-lg bg-[#120c06]/55 p-4 backdrop-blur-md">
  <SidebarCard title="Notes">
  <ToolItem label="Add notes from the article icons" />

  <CollapsiblePanel title="Important Notes" accent="blue" defaultOpen>
    <ImportantNotesPanel
      articleId={articleId}
      refreshKey={summaryRefreshKey}
    />
  </CollapsiblePanel>

  <CollapsiblePanel title="AI Summaries" accent="emerald">
    <SavedSummariesPanel
      articleId={articleId}
      refreshKey={summaryRefreshKey}
    />
  </CollapsiblePanel>
</SidebarCard>
</div>

      {/* DICTIONARY */}
       <div className="border border-amber-600 rounded-lg bg-black/30
backdrop-blur-xl
border-r border-white/10">
      <SidebarCard title="Dictionary ">
       
        <input
          type="text"
          placeholder="Search term…"
          className="w-full rounded bg-neutral-900 border border-neutral-800 px-2 py-1 text-sm text-neutral-200 placeholder-neutral-500"
        />

        <div className="mt-2 space-y-1 text-xs text-neutral-400">
          <p>Ohm’s Law</p>
          <p>Resistance</p>
          <p>Voltage</p>
        </div>
        
      </SidebarCard>
      </div>

      {/* HIGHLIGHTS */}
      <SidebarCard title="Highlights">
        <div className="flex gap-2 items-center">
          <span className="h-3 w-3 rounded bg-yellow-400"></span>
          <span className="text-xs text-neutral-400">Important</span>
        </div>

        <div className="flex gap-2 items-center mt-1">
          <span className="h-3 w-3 rounded bg-blue-400"></span>
          <span className="text-xs text-neutral-400">Review later</span>
        </div>

        <button className="mt-2 text-xs text-blue-400 hover:underline">
          Jump to highlighted text
        </button>
      </SidebarCard>

    </aside>
  );
}

/* ---------- Reusable Subcomponents ---------- */

function SidebarCard({ title, children }) {
  return (
    <section className="rounded-lg border border-neutral-800 bg-neutral-900/40 p-3">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">
        {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

function ToolItem({ label, hint }) {
  return (
    <div className="flex flex-col text-sm text-neutral-300">
      <span>{label}</span>
      {hint && (
        <span className="text-xs text-neutral-500">{hint}</span>
      )}
    </div>
  );
}


function CollapsiblePanel({ title, children, accent = "blue", defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  const accentClass =
    accent === "emerald"
      ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/5"
      : "text-blue-400 border-blue-500/20 bg-blue-500/5";

  return (
    <div className={`rounded-xl border ${accentClass}`}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-3 py-2 text-left"
      >
        <span className="text-[11px] font-semibold uppercase tracking-wide">
          {title}
        </span>

        <span className="text-xs">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="border-t border-white/10 px-3 py-3">
          {children}
        </div>
      )}
    </div>
  );
}