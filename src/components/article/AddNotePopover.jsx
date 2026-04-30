"use client";

import { useState } from "react";
import { useArticle } from "@/context/ArticleContext";

export default function AddNotePopover({ blockId, onClose }) {
  const { articleId, refreshSummaries } = useArticle();
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!text.trim()) return;

    try {
      setSaving(true);

      const res = await fetch("/api/articles/add-note", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          articleId,
          blockId,
          noteText: text.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to save note");
      }

      refreshSummaries();
      onClose();
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to save note");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="absolute right-10 top-0 z-50 w-80 rounded-2xl border border-amber-400/20 bg-gradient-to-br from-[#1a120b] via-neutral-950 to-[#07111f] p-4 shadow-[0_20px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl">
      <div className="mb-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-400">
          Quick Note
        </p>
        <h4 className="mt-1 text-sm font-semibold text-neutral-100">
          Save an important idea
        </h4>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write what you want to remember from this section..."
        rows={4}
        className="w-full resize-none rounded-xl border border-neutral-800 bg-black/40 p-3 text-sm leading-6 text-neutral-200 outline-none placeholder:text-neutral-600 focus:border-amber-400/50"
      />

      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          onClick={onClose}
          className="rounded-lg border border-neutral-700 px-3 py-1.5 text-xs text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200"
        >
          Cancel
        </button>

        <button
          onClick={handleSave}
          disabled={saving || !text.trim()}
          className="rounded-lg bg-amber-500 px-4 py-1.5 text-xs font-semibold text-black hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Note"}
        </button>
      </div>
    </div>
  );
}