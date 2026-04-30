import CategoryCards from "@/components/home/CategoryCards";
import HeroSlider from "@/components/home/HeroSlider";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import StudyBanner from "@/components/home/StudyBanner";
import TrendingArticles from "@/components/home/TrendingArticles";

export default async function HomePage() {
  // ✅ MUST await the server client
  const supabase = await createSupabaseServerClient();

  // ✅ Fetch categories from Supabase
  const { data: categories, error } = await supabase
    .from("categories")
    .select("id, slug, title, description");

  if (error) {
    console.error("Error fetching categories:", error);
  }

  return (
    <>
      <HeroSlider />
      <CategoryCards categories={categories ?? []} />
      <StudyBanner />
      <TrendingArticles />
    </>
  );
}
