import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function POST(req) {
  try {
    const { summaryId } = await req.json();

    if (!summaryId) {
      return NextResponse.json(
        { error: "Missing summaryId" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { error } = await supabase
      .from("article_generated_summaries")
      .delete()
      .eq("id", summaryId);

    if (error) throw error;

    return NextResponse.json({
      success: true,
      message: "Summary discarded",
    });
  } catch (err) {
    console.error("DISCARD SUMMARY ERROR:", err);

    return NextResponse.json(
      { error: "Failed to discard summary" },
      { status: 500 }
    );
  }
}