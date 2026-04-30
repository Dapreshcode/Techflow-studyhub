export default function ExampleBlock({ block }) {
  return (
    <div className=" rounded-lg p-6 bg-transparent " >
     

      <div className="space-y-4">
        {block.steps.map((step, index) => {
          if (step.type === "text") {
            return (
              <p
                key={index}
                className="text-neutral-300 leading-relaxed"
              >
                {step.content}
              </p>
            );
          }

          if (step.type === "equation") {
            return (
              <div
                key={index}
                className=" bg-[#120c06]/30 p-3 rounded-md text-center"
              >
                {step.latex}
              </div>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}
