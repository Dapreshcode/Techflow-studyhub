import ArticleObjective from "./ArticleObjective";
import ArticleSummary from "./ArticleSummary";
import KeyFormulae from "./KeyFormulae";

export default function ArticleOverview({
  summary,
  learning_objectives,
  key_formulae
}) {
  return (
    <>
    <div className="fixed inset-0 -z-20 bg-black/55" />
    <section className="rounded-xl border border-amber-600  p-6 space-y-6 mb-20"  style={{ backgroundImage: "url('/study-bg.png')" }}>

      {/* Learning objectives */}
      {Array.isArray(learning_objectives) && learning_objectives.length > 0 && (
        <ArticleObjective learning_objectives={learning_objectives} />
      )}

      {/* Summary (ONLY if explicitly provided) */}
      {typeof summary === "string" && summary.trim().length > 0 && (
        <ArticleSummary summary={summary} />
      )}

      {/* Key formulae always derive from content */}
     <KeyFormulae formulae={key_formulae} />


    </section>
    </>
  );
}
