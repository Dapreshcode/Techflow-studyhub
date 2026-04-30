import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";

import ArticleHeader from "@/components/article/ArticleHeader";
import ArticleContent from "@/components/article/ArticleContent";
import ArticleOverview from "@/components/article/ArticleOverview";
import ArticleHeroImage from "@/components/article/ArticleHeroImage";
import GenerateSummary from "@/components/article/GenerateSummary";
import ArticleContextSetter from "@/components/article/ArticleContextSetter";
import PracticePanel from "@/components/article/PracticePanel";

import { extractTOC } from "@/lib/extractTOC";

export default async function ArticlePage({ params }) {
  // ✅ params must be awaited
  const { articleSlug } = await params;

  const supabase = await createSupabaseServerClient();

  const { data: article, error } = await supabase
  .from("articles")
 .select(" id, title, content, hero_image_url, learning_objectives, key_formulae")
  .eq("slug", articleSlug)
  .single();

  console.log("ARTICLE:", article);
if (article) {
  console.log("ARTICLE ID:", article.id);
}


  if (error || !article) {
    notFound();
  }

  console.log("OBJECTIVES:", article.learning_objectives);

  const normalizedContent =
    typeof article.content === "string"
      ? JSON.parse(article.content)
      : article.content;

  // ✅ Extract TOC here
  const toc = extractTOC(normalizedContent);

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <ArticleHeader
          title={article.title}
          readingTime={calculateReadingTime(normalizedContent)}
        />

        <ArticleHeroImage
          src={article.hero_image_url}
          alt={article.title}
        />

  <ArticleOverview
  summary={article.summary}
  content={normalizedContent}
  learning_objectives={article.learning_objectives}
  key_formulae={article.key_formulae}
/>



        

        {/* Main article only — sidebar is NOT here */}
        <div className="flex gap-8">
          <div className="flex-1 min-w-0">

          <PracticePanel content={normalizedContent} />
            <ArticleContent content={normalizedContent} />
            
             <GenerateSummary
  articleId={article.id}
content={normalizedContent}
/>

<ArticleContextSetter articleId={article.id} />


          </div>
        </div>
      </div>
    </main>
  );
}

/* Reading time utility */
function calculateReadingTime(content) {
  if (!Array.isArray(content)) return null;

  const words = content
    .filter(block => block.type === "text")
    .map(block => block.content)
    .join(" ")
    .split(" ").length;

  return Math.ceil(words / 200);
}
