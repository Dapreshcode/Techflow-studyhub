import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("SAVE SUMMARY BODY:", body);

    const { summaryId } = body;

    if (!summaryId) {
      return NextResponse.json(
        { error: "Missing summaryId" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("article_generated_summaries")
      .update({ approved: true })
      .eq("id", summaryId)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("SAVE SUMMARY ERROR:", err);

    return NextResponse.json(
      { error: "Failed to save summary" },
      { status: 500 }
    );
  }
}