"use client";

import { useEffect } from "react";
import { useArticle } from "@/context/ArticleContext";

import TextBlock from "./TextBlock";
import EquationBlock from "./EquationBlock";
import MediaBlock from "./MediaBlock";
import ExampleBlock from "./ExampleBlock";
import InlineActions from "./InlineActions";

export default function ArticleContent({ content }) {
  const { setToc, isReadingMode } = useArticle();
  

  // 🔹 Extract TOC from article blocks
  useEffect(() => {
  if (!Array.isArray(content)) return;

  const extractedTOC = content
    .filter(block => block.id)
    .map(block => ({
      id: block.id,
      label: formatId(block.id),
    }));

  setToc(extractedTOC);
}, [content, setToc]);

function formatId(id) {
  return id
    .replace(/-/g, " ")
    .replace(/\b\w/g, char => char.toUpperCase());
}


  if (!content) {
    return <p className="text-red-500">No content found.</p>;
  }

  if (!Array.isArray(content)) {
    return (
      <pre className="text-sm text-red-400">
        Invalid content format. Expected array.
      </pre>
    );
  }

 return (
  <article
    className={`transition-all duration-500 ${
      isReadingMode
        ? "space-y-8 text-[18px] leading-9"
        : "space-y-10 text-base leading-8"
    }`}
  >
    {content.map((block) => (
      <section
        key={block.id}
        id={block.id}
        data-block-id={block.id}
        className={`
          group relative scroll-mt-24 rounded-3xl
          border transition-all duration-500
          ${
            isReadingMode
              ? "border-white/10 bg-black/25 px-6 py-7 shadow-[0_18px_70px_rgba(0,0,0,0.35)] backdrop-blur-sm"
              : "border-white/10 bg-black/35 px-7 py-7 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-md"
          }
        `}
      >
        {block.section && (
          <h2
            className={`mb-5 font-serif font-semibold tracking-tight text-amber-100 ${
              isReadingMode ? "text-3xl md:text-4xl" : "text-3xl"
            }`}
          >
            {block.title ?? formatId(block.id)}
          </h2>
        )}

        {renderBlock(block)}

        {!isReadingMode && <InlineActions blockId={block.id} />}
      </section>
    ))}
  </article>
);
}

function renderBlock(block) {
  switch (block.type) {
    case "text":
      return <TextBlock block={block} />;

    case "equation":
      return <EquationBlock block={block} />;

    case "media":
      return <MediaBlock block={block} />;

    case "example":
      return <ExampleBlock block={block} />;

    default:
      return null;
  }
}
