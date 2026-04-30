"use client";

import { useEffect, useState } from "react";
import { useArticle } from "@/context/ArticleContext";
import SummaryActions from "./SummaryActions";

export default function GenerateSummary({ articleId, content }) {
  const { refreshSummaries } = useArticle();

  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [generated, setGenerated] = useState(null);
  const [savedSummary, setSavedSummary] = useState(null);

  useEffect(() => {
    async function fetchApprovedSummary() {
      if (!articleId) return;

      try {
        setChecking(true);

        const res = await fetch("/api/articles/get-approved-summary", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ articleId }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to check summary");
        }

        setSavedSummary(data.summary);
      } catch (err) {
        console.error(err);
      } finally {
        setChecking(false);
      }
    }

    fetchApprovedSummary();
  }, [articleId]);

  async function handleGenerate() {
    if (!articleId || !content?.length) {
      alert("Article data missing.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/articles/generate-summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          articleId,
          content,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate summary");
      }

      setGenerated(data);
    } catch (err) {
      console.error(err);
      alert(err.message || "Summary generation failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-24 border-t border-neutral-800 pt-10 space-y-6">
      <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-neutral-950 via-neutral-950 to-amber-950/20 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.35)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              AI Study Assistant
            </p>

            <h3 className="mt-2 text-xl font-semibold text-neutral-100">
              Article Summary
            </h3>

            <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-400">
              Generate a clean study summary from this article and save it to your study notes.
            </p>
          </div>

          {!savedSummary && !generated && (
            <button
              onClick={handleGenerate}
              disabled={loading || checking}
              className="rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Generating..." : checking ? "Checking..." : "Generate Summary"}
            </button>
          )}
        </div>
  
       {savedSummary && !generated && (
  <p className="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
    Summary already saved. View it in your Notes panel.
  </p>
)}

        {generated && (
          <GeneratedSummaryPreview
            generated={generated}
            onClear={() => setGenerated(null)}
            onSaved={() => {
  refreshSummaries();
  setGenerated(null);
  setSavedSummary(null);
}}
          />
        )}
      </div>
    </section>
  );
}

function GeneratedSummaryPreview({ generated, onClear, onSaved }) {
  return (
    <div className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-400">
            Preview
          </p>
          <h4 className="mt-1 text-lg font-semibold text-neutral-100">
            Generated Summary
          </h4>
        </div>

        <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-xs text-blue-300">
          Not saved yet
        </span>
      </div>

      <SummaryBody
        text={generated.text}
        equations={generated.equations}
      />

      <SummaryActions
        generated={generated}
        onSaved={onSaved}
        onDiscarded={onClear}
      />
    </div>
  );
}

function SavedSummaryCard({ summary }) {
  return (
    <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-5">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-400">
            Saved Note
          </p>
          <h4 className="mt-1 text-lg font-semibold text-neutral-100">
            Your Saved Summary
          </h4>
        </div>

        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
          Saved
        </span>
      </div>

      <SummaryBody
        text={summary.summary_text}
        equations={summary.summary_equations}
      />
    </div>
  );
}

function SummaryBody({ text, equations }) {
  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {text?.map((p, i) => (
          <p
            key={i}
            className="text-sm leading-7 text-neutral-300"
          >
            {p}
          </p>
        ))}
      </div>

      {equations?.length > 0 && (
        <div className="space-y-2 border-t border-neutral-800 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-400">
            Key Formulae
          </p>

          {equations.map((eq, i) => (
            <div
              key={i}
              className="rounded-xl border border-neutral-800 bg-black/30 px-4 py-3 text-center text-sm text-amber-200"
            >
              {eq}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}