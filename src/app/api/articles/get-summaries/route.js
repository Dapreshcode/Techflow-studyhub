import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function POST(req) {
  try {
    const { articleId } = await req.json();

    if (!articleId) {
      return NextResponse.json(
        { error: "Missing articleId" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("article_generated_summaries")
      .select("id, summary_text, summary_equations")
      .eq("article_id", articleId)
      .eq("approved", true)
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ summaries: data });
  } catch (err) {
    console.error("FETCH SUMMARIES ERROR:", err);

    return NextResponse.json(
      { error: "Failed to fetch summaries" },
      { status: 500 }
    );
  }
}