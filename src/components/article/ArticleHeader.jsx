"use client";

import { BookOpen, Clock, CheckCircle2, PlayCircle } from "lucide-react";
import { useArticle } from "@/context/ArticleContext";

export default function StudyHeader({
  title = "Statement of Ohm’s Law",
  category = "Electrical Engineering",
  course = "Circuit Analysis",
  description = "Understand the relationship between voltage, current, and resistance with clear explanations, equations, examples, and practice questions.",
  progress = 35,
  sectionsRead = 2,
  totalSections = 6,
}) {
  const { studyMode } = useArticle();

  return (
    <section className="relative mb-10 overflow-hidden rounded-[2rem] border border-amber-900/25 bg-[#120b05]/55 px-7 py-8 shadow-[0_24px_90px_rgba(0,0,0,0.45)] backdrop-blur-md">
      {/* soft background texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(245,158,20,0.18),transparent_35%),radial-gradient(circle_at_90%_30%,rgba(120,53,15,0.18),transparent_40%)]" />

      <div className="relative z-10">
        {/* breadcrumb */}
        <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-neutral-400">
          <span>{category}</span>
          <span className="text-amber-500/60">•</span>
          <span>{course}</span>
          <span className="text-amber-500/60">•</span>
          <span className="text-amber-200">{title}</span>
        </div>

        {/* main title row */}
        <div className="grid gap-8 lg:grid-cols-[1fr_280px] lg:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
              <BookOpen size={14} />
              {studyMode === "reading" ? "Reading Mode" : "Study Mode"}
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-amber-50 md:text-5xl">
              {title}
            </h1>

            <p className="mt-4 max-w-2xl text-[17px] leading-8 text-neutral-300/90">
              {description}
            </p>
          </div>

          {/* progress card */}
          <div className="rounded-2xl border border-amber-900/25 bg-black/25 p-4 shadow-inner">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-neutral-400">Progress</span>
              <span className="text-sm font-semibold text-amber-300">
                {progress}% complete
              </span>
            </div>

            <div className="h-2 rounded-full bg-neutral-800/80">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-orange-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="mb-1 flex items-center gap-2 text-neutral-400">
                  <CheckCircle2 size={14} />
                  Sections
                </div>
                <p className="font-medium text-neutral-200">
                  {sectionsRead} / {totalSections} read
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="mb-1 flex items-center gap-2 text-neutral-400">
                  <Clock size={14} />
                  Estimate
                </div>
                <p className="font-medium text-neutral-200">12 min</p>
              </div>
            </div>
          </div>
        </div>

        {/* action row */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black shadow-[0_10px_30px_rgba(245,158,11,0.25)] transition hover:bg-amber-400">
            <PlayCircle size={17} />
            Continue Studying
          </button>

          <button className="rounded-xl border border-amber-900/30 bg-white/[0.04] px-5 py-2.5 text-sm text-neutral-300 transition hover:bg-white/[0.08] hover:text-white">
            Start Practice
          </button>

          <button className="rounded-xl border border-amber-900/30 bg-white/[0.04] px-5 py-2.5 text-sm text-neutral-300 transition hover:bg-white/[0.08] hover:text-white">
            View Notes
          </button>
        </div>
      </div>
    </section>
  );
}