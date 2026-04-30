export default function KeyFormulae({ formulae }) {
  if (!Array.isArray(formulae) || formulae.length === 0) {
    return null;
  }

  return (
    <section>
      <h3 className="text-lg font-semibold text-neutral-200 mb-4">
        Key Formulae
      </h3>

      <div className="space-y-4">
        {formulae.map((item, index) => (
          <div
            key={index}
            className="rounded-lg  bg-[#120c06]/55  p-4"
          >
            <div className="text-center text-lg mb-2">
              {item.latex}
            </div>

            {item.description && (
              <p className="text-sm text-neutral-400">
                {item.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
