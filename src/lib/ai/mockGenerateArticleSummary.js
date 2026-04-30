/**
 * Temporary summary generator
 * Mirrors AI output structure
 */
export async function mockGenerateArticleSummary(content) {
  // Extract basic signals from article blocks
  const textBlocks = content
    .filter(block => block.type === "text")
    .map(block => block.content);

  const equationBlocks = content
    .filter(block => block.type === "equation")
    .map(block => block.latex);

  return {
    text: [
      textBlocks[0] ||
        "This article introduces core engineering principles.",
      "It explains governing relationships between electrical parameters.",
      "Fundamental analytical laws are presented for circuit evaluation."
    ],
    equations:
      equationBlocks.length > 0
        ? [equationBlocks[0]]
        : ["V = IR"]
  };
}
