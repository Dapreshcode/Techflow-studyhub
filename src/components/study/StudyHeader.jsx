export default function StudyHeader() {
  return (
    <header className="sticky top-0 z-40 bg-black/80 backdrop-blur border-b border-white/10">
      <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          Schrödinger Equation
        </h1>

        <div className="flex items-center gap-4 text-sm opacity-80">
          <span>74% complete</span>
          <span>7 / 6 sections read</span>
        </div>
      </div>
    </header>
  );
}
