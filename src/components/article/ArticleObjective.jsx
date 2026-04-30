export default function ArticleObjective({ learning_objectives }) {
  if (!learning_objectives?.length) return null;

  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold text-neutral-300 mb-2">
        Learning Objectives
      </h3>

      <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-400">
        {learning_objectives.map((objective, index) => (
          <li key={index}>{objective}</li>
        ))}
      </ul>
    </div>
  );
}
