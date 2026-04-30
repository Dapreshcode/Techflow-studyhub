export default function EquationBlock({ block }) {
  return (
    <div className="my-6 rounded-2xl border border-amber-900/25 bg-black/35 px-6 py-5 shadow-inner">
      <div className="text-center font-serif text-xl font-semibold text-amber-100">
        {block.equation}
      </div>

      {block.caption && (
        <p className="mt-3 text-sm leading-6 text-neutral-400">
          {block.caption}
        </p>
      )}
    </div>
  );
}