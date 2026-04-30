"use client";

import { useEffect, useState } from "react";

export default function ImportantNotesPanel({ articleId, refreshKey }) {
  const [notes, setNotes] = useState([]);

  async function fetchNotes() {
    if (!articleId) return;

    const res = await fetch("/api/articles/get-notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ articleId }),
    });

    const data = await res.json();

    if (res.ok) {
      setNotes(data.notes || []);
    }
  }

  useEffect(() => {
    fetchNotes();
  }, [articleId, refreshKey]);

  return (
    <div className="space-y-2">
      {notes.length === 0 && (
        <p className="text-xs text-neutral-500">
          No notes yet
        </p>
      )}

      {notes.map(note => (
        <div
          key={note.id}
          className="rounded-md border border-blue-500/20 bg-blue-500/5 p-2 text-xs text-neutral-300"
        >
          {note.note_text}
        </div>
      ))}
    </div>
  );
}