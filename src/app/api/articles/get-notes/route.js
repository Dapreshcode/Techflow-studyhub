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
      .from("user_article_notes")
      .select("*")
      .eq("article_id", articleId)
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ notes: data });
  } catch (err) {
    console.error("GET NOTES ERROR:", err);

    return NextResponse.json(
      { error: "Failed to fetch notes" },
      { status: 500 }
    );
  }
}