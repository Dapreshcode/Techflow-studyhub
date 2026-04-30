"use client";

import { useState } from "react";

export default function SummaryActions({ generated, onSaved, onDiscarded }) {
  const [message, setMessage] = useState("");
  const [discarding, setDiscarding] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    try {
      setSaving(true);
      setMessage("");

      if (!generated?.id) {
        throw new Error("Summary ID missing");
      }

      const res = await fetch("/api/articles/save-summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          summaryId: generated.id,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to save summary");
      }

      setMessage("Summary saved successfully.");

      setTimeout(() => {
        onSaved?.();
      }, 1200);
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to save summary");
    } finally {
      setSaving(false);
    }
  }

  async function handleDiscard() {
    try {
      setDiscarding(true);

      if (!generated?.id) {
        throw new Error("Summary ID missing");
      }

      const res = await fetch("/api/articles/discard-summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          summaryId: generated.id,
        }),
      });

      const raw = await res.text();

      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        console.error("DISCARD RAW RESPONSE:", raw);
        throw new Error("Discard route is returning HTML. The API route is not being found.");
      }

      if (!res.ok) {
        throw new Error(data.error || "Failed to discard summary");
      }

      onDiscarded?.();
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to discard summary");
    } finally {
      setDiscarding(false);
    }
  }

  return (
    <div className="mt-4 space-y-3">
      <div className="flex gap-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-3 py-1 bg-green-600 rounded"
        >
          {saving ? "Saving..." : "Save Summary"}
        </button>

        <button
          onClick={handleDiscard}
          disabled={discarding}
          className="px-3 py-1 bg-red-600 rounded"
        >
          {discarding ? "Discarding..." : "Discard"}
        </button>
      </div>

      {message && (
        <p className="text-sm text-green-400">
          {message}
        </p>
      )}
    </div>
  );
}