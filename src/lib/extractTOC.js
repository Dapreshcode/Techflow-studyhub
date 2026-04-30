export function extractTOC(content) {
  if (!Array.isArray(content)) return [];

  return content
    .filter(block => block.section)
    .map(block => ({
      id: block.id,
      label: block.title,
    }));
}
