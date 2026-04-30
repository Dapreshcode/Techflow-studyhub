import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import ArticleCard from "@/components/article/ArticleCard";

export default async function SubtopicPage({ params }) {
  const { categorySlug, topicSlug, subTopicSlug } = await params;

  const supabase = await createSupabaseServerClient();

  const { data: topic, error: topicError } = await supabase
    .from("topics")
    .select("id, title, slug")

    .eq("slug", topicSlug)
    .single();

  if (topicError || !topic) notFound();

  const { data: subtopic, error: subtopicError } = await supabase
    .from("subtopics")
    .select("id, title")
    .eq("slug", subTopicSlug)
    .eq("topic_id", topic.id)
    .single();

  if (subtopicError || !subtopic) notFound();

  const { data: articles } = await supabase
    .from("articles")
    .select("id, title, slug")
    .eq("subtopic_id", subtopic.id)
    .order("created_at", { ascending: true });

  return (
    <section className="min-h-screen px-6 py-16">
      <h1 className="text-3xl font-bold text-white mb-8">
        {subtopic.title}
      </h1>

      <ArticleCard
  articles={articles}
  categorySlug={categorySlug}
  topicSlug={topicSlug}
  subtopicSlug={subtopic.slug}
/>

    </section>
  );
}
