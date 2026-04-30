import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function POST(req) {
  try {
    const { articleId, blockId, noteText } = await req.json();

    if (!articleId || !noteText) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("user_article_notes")
      .insert({
        article_id: articleId,
        block_id: blockId,
        note_text: noteText,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ note: data });
  } catch (err) {
    console.error("ADD NOTE ERROR:", err);

    return NextResponse.json(
      { error: "Failed to add note" },
      { status: 500 }
    );
  }
}