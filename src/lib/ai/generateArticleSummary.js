import { openai } from "./openaiClient";

/**
 * Generate structured article summary
 */
export async function generateArticleSummary(content) {
  const flattenedText = content
    .map(block => {
      if (block.type === "text") return block.content;
      if (block.type === "equation") return block.latex;
      if (block.type === "example") {
        return block.steps
          ?.map(step =>
            step.type === "text" ? step.content : step.latex
          )
          .join(" ");
      }
      return "";
    })
    .join("\n");

  const prompt = `
You are generating a structured academic summary.

Return ONLY valid JSON in this format:

{
  "text": ["paragraph1", "paragraph2"],
  "equations": ["equation1"]
}

Rules:
- Max 3 short paragraphs
- Extract key governing principles
- Extract only fundamental equations
- Do not explain examples
- Do not include markdown

Article content:
${flattenedText}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-5-mini",
    messages: [
      {
        role: "system",
        content: "You summarize engineering academic content.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.2,
  });

  const raw = response.choices[0].message.content;

  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("AI returned invalid JSON");
  }
}
