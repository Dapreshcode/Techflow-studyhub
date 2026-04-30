import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import TopicCards from "@/components/topics/TopicCards";

export default async function CategoryTopicsPage({ params }) {
  const { categorySlug } = await params;
  const supabase = await createSupabaseServerClient();

  // Get category
  const { data: category } = await supabase
    .from("categories")
    .select("id, title")
    .eq("slug", categorySlug)
    .single();

  if (!category) notFound();

  // Get topics
  const { data: topics } = await supabase
    .from("topics")
    .select("id, title, slug")
    .eq("category_id", category.id);

  return (
    <section className="min-h-screen px-6 py-16">
      <h1 className="text-3xl font-bold text-white mb-8">
        {category.title}
      </h1>

      <TopicCards
        topics={topics || []}
        categorySlug={categorySlug}
      />
    </section>
  );
}
