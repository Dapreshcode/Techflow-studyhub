"use client";

import { useMemo, useState } from "react";
import { useArticle } from "@/context/ArticleContext";

export default function PracticePanel({ content }) {
  const { isPracticeMode } = useArticle();
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const questions = useMemo(() => {
    if (!Array.isArray(content)) return [];

    return content
      .filter((block) => block.id)
      .slice(0, 6)
      .map((block, index) => ({
        id: block.id,
        section: block.title || formatId(block.id),
        question: `What is the key idea in "${block.title || formatId(block.id)}"?`,
        options: [
          "It explains the main concept of this section.",
          "It is only a decorative section.",
          "It should be skipped during revision.",
          "It has no connection to the article.",
        ],
        correctIndex: 0,
        explanation:
          "This question is temporarily generated from the article section. Later, you can replace it with Supabase questions per section.",
      }));
  }, [content]);

  if (!isPracticeMode) return null;

  return (
    <section className="mb-8 rounded-[2rem] border border-amber-500/20 bg-black/40 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-md md:p-6">
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300/80">
          Practice Mode
        </p>

        <h2 className="mt-2 font-serif text-2xl font-semibold text-amber-50">
          Section-based quick questions
        </h2>

        <p className="mt-2 text-sm leading-6 text-neutral-400">
          The article remains visible while questions update around each section.
          This keeps practice connected to reading instead of separating them.
        </p>
      </div>

      <div className="space-y-4">
        {questions.map((item, questionIndex) => {
          const selected = selectedAnswers[item.id];
          const answered = selected !== undefined;
          const isCorrect = selected === item.correctIndex;

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-white/10 bg-white/[0.035] p-4"
            >
              <p className="mb-1 text-xs text-amber-300/80">
                Section {questionIndex + 1}: {item.section}
              </p>

              <h3 className="mb-4 text-sm font-semibold leading-6 text-neutral-100">
                {item.question}
              </h3>

              <div className="grid gap-2">
                {item.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  const revealCorrect =
                    answered && optionIndex === item.correctIndex;

                  return (
                    <button
                      key={option}
                      onClick={() =>
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [item.id]: optionIndex,
                        }))
                      }
                      className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                        revealCorrect
                          ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                          : isSelected && !isCorrect
                          ? "border-red-400/40 bg-red-500/10 text-red-200"
                          : "border-white/10 bg-black/25 text-neutral-300 hover:border-amber-400/30 hover:bg-amber-500/10"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  className={`mt-4 rounded-xl border px-4 py-3 text-sm leading-6 ${
                    isCorrect
                      ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                      : "border-red-400/30 bg-red-500/10 text-red-200"
                  }`}
                >
                  <strong>{isCorrect ? "Correct." : "Not quite."}</strong>{" "}
                  {item.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function formatId(id) {
  return id
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}