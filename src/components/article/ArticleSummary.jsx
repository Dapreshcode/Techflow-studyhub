export default function ArticleSummary({ summary, content }) {
  const text =
    summary ??
    content
      ?.filter(b => b.type === "text")
      ?.slice(0, 2)
      ?.map(b => b.content)
      ?.join(" ");

  if (!text) return null;

  return (
    <div>
      <h3 className="text-sm font-semibold text-neutral-300 mb-2">
        Summary
      </h3>
      <p className="text-sm text-neutral-400 leading-relaxed">
        {text}
      </p>
    </div>
  );
}
