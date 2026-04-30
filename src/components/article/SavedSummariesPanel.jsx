"use client";

import { useEffect, useState } from "react";

export default function SavedSummariesPanel({ articleId, refreshKey }) {
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchSummaries() {
    if (!articleId) return;

    try {
      setLoading(true);

      const res = await fetch("/api/articles/get-summaries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ articleId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch summaries");
      }

      setSummaries(data.summaries || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSummaries();
  }, [articleId, refreshKey]);

  return (
    <div className="space-y-3">
      {loading && (
        <p className="text-xs text-neutral-500">
          Loading saved summaries...
        </p>
      )}

      {!loading && summaries.length === 0 && (
        <p className="text-xs text-neutral-500">
          No saved summaries yet.
        </p>
      )}

      {summaries.map((summary) => (
  <div
    key={summary.id}
    className="rounded-xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-neutral-950 p-3 shadow-sm"
  >
    <div className="mb-2 flex items-center justify-between gap-2">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-400">
        AI Summary
      </p>

      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
        Saved
      </span>
    </div>

    <div className="space-y-2">
      {summary.summary_text?.slice(0, 2).map((text, index) => (
        <p
          key={index}
          className="text-[12px] leading-5 text-neutral-300"
        >
          {text}
        </p>
      ))}
    </div>

    {summary.summary_text?.length > 2 && (
      <p className="mt-2 text-[11px] text-neutral-500">
        +{summary.summary_text.length - 2} more points
      </p>
    )}

    {summary.summary_equations?.length > 0 && (
      <div className="mt-3 rounded-lg border border-neutral-800 bg-black/30 px-3 py-2 text-center text-[12px] font-medium text-amber-300">
        {summary.summary_equations[0]}
      </div>
    )}

    <button className="mt-3 w-full rounded-lg border border-neutral-700 px-3 py-1.5 text-left text-[12px] text-neutral-300 hover:bg-neutral-800">
      View full summary
    </button>
  </div>
))}
    </div>
  );
}