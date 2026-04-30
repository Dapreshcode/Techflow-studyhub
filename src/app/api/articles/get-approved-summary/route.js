import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function POST(req) {
  try {
    const { articleId } = await req.json();

    if (!articleId) {
      return NextResponse.json({ error: "Missing articleId" }, { status: 400 });
    }

    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("article_generated_summaries")
      .select("id, summary_text, summary_equations, approved, created_at")
      .eq("article_id", articleId)
      .eq("approved", true)
      .maybeSingle();

    if (error) throw error;

    return NextResponse.json({ summary: data || null });
  } catch (err) {
    console.error("GET APPROVED SUMMARY ERROR:", err);

    return NextResponse.json(
      { error: "Failed to fetch approved summary" },
      { status: 500 }
    );
  }
}