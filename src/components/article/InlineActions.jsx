"use client";

import { useState } from "react";
import AddNotePopover from "./AddNotePopover";

export default function InlineActions({ blockId }) {
  const [showNote, setShowNote] = useState(false);

  return (
    <div
      className={`absolute -right-14 top-4 z-40 flex flex-col gap-2 transition-opacity duration-200 ${
        showNote ? "opacity-100" : "opacity-0 group-hover:opacity-100"
      }`}
    >
      <button className="grid h-9 w-9 place-items-center rounded-full border border-amber-500/20 bg-[#17100a]/90 text-sm text-amber-300 shadow-lg hover:bg-amber-500/10">
        ✎
      </button>

      <div className="relative">
        <button
          onClick={() => setShowNote((prev) => !prev)}
          className="grid h-9 w-9 place-items-center rounded-full border border-blue-500/20 bg-[#17100a]/90 text-sm text-blue-300 shadow-lg hover:bg-blue-500/10"
        >
          +
        </button>

        {showNote && (
          <AddNotePopover
            blockId={blockId}
            onClose={() => setShowNote(false)}
          />
        )}
      </div>

      <button className="grid h-9 w-9 place-items-center rounded-full border border-neutral-700 bg-[#17100a]/90 text-sm text-neutral-300 shadow-lg hover:bg-neutral-800">
        ◦
      </button>
    </div>
  );
}