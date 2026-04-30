import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import SubtopicCards from "@/components/topics/SubTopicCards";

export default async function TopicPage({ params }) {
  const { categorySlug, topicSlug } = await params;
  const supabase = await createSupabaseServerClient();

  const { data: topic, error: topicError } = await supabase
    .from("topics")
    .select("id, title, slug")
    .eq("slug", topicSlug)
    .single();

  if (topicError || !topic) {
    notFound();
  }

  const { data: subtopics, error: subError } = await supabase
    .from("subtopics")
    .select("id, title, slug")
    .eq("topic_id", topic.id)
    .order("created_at", { ascending: true });

  if (subError) {
    console.error(subError);
  }

  return (
    <section className="min-h-screen px-6 py-16">
      <h1 className="text-3xl font-bold text-white mb-8">
        {topic.title}
      </h1>

      <SubtopicCards
        subtopics={subtopics || []}
        categorySlug={categorySlug}
        topicSlug={topic.slug}
      />
    </section>
  );
}
