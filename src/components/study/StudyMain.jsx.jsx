"use client";

export default function StudyMain() {
  return (
    <main className="relative flex-1 overflow-y-auto px-6 py-8">
      
      {/* ARTICLE HEADER */}
      <section className="mb-10 border-b border-amber-900/30 pb-6">
        <h1 className="text-3xl font-semibold text-amber-100">
          Schrödinger Equation
        </h1>

        <div className="mt-3 flex items-center gap-4 text-sm text-amber-400/80">
          <span>Intermediate</span>
          <span>•</span>
          <span>12 min read</span>
          <span>•</span>
          <span>74% complete</span>
        </div>
      </section>

      {/* ARTICLE CONTENT */}
      <section className="space-y-8">
        <div className="prose prose-invert max-w-none text-amber-100/90">
          <p>
            The Schrödinger equation is a fundamental equation in quantum
            mechanics that describes how the quantum state of a physical
            system evolves over time.
          </p>

          {/* Placeholder for highlighted term */}
          <div className="relative inline-block cursor-pointer text-amber-300 underline">
            Wave function
            {/* Highlight definition card */}
            <div className="absolute left-0 top-full z-20 mt-2 w-72 rounded-xl
              bg-[#1a120c] border border-amber-900/40 p-4 shadow-xl">
              <p className="text-sm text-amber-100">
                A mathematical function that describes the quantum state
                of a particle or system.
              </p>
              <button className="mt-2 text-xs text-amber-400 hover:underline">
                View full concept
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* EMBEDDED VIDEO */}
      <section className="mt-14 border-t border-amber-900/30 pt-8">
        <h2 className="mb-4 text-xl font-medium text-amber-200">
          Video Explanation
        </h2>

        <div className="aspect-video w-full rounded-xl bg-black/40
          border border-amber-900/30 flex items-center justify-center text-amber-400">
          Video placeholder
        </div>
      </section>

      {/* SECTION ASSESSMENT */}
      <section className="mt-14 border-t border-amber-900/30 pt-8">
        <h2 className="mb-4 text-xl font-medium text-amber-200">
          Quick Assessment
        </h2>

        <div className="rounded-xl bg-black/30 border border-amber-900/30 p-6">
          <p className="text-amber-100 mb-4">
            What does the wave function represent?
          </p>

          <button className="rounded-lg bg-amber-700/30 px-4 py-2 text-sm text-amber-200">
            Submit Answer
          </button>
        </div>
      </section>

      {/* PAST QUESTIONS */}
      <section className="mt-14 border-t border-amber-900/30 pt-8">
        <h2 className="mb-4 text-xl font-medium text-amber-200">
          Past Questions & Solutions
        </h2>

        <div className="space-y-4">
          <div className="rounded-xl bg-black/30 border border-amber-900/30 p-5">
            <p className="text-amber-100">
              WAEC 2019 – Explain the physical meaning of the wave function.
            </p>
            <button className="mt-3 text-sm text-amber-400 hover:underline">
              View Solution
            </button>
          </div>

          <div className="rounded-xl bg-black/30 border border-amber-900/30 p-5">
            <p className="text-amber-100">
              MIT OpenCourse – Schrödinger equation applications.
            </p>
            <button className="mt-3 text-sm text-amber-400 hover:underline">
              View Solution
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}
