import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { mockGenerateArticleSummary } from "@/lib/ai/mockGenerateArticleSummary";

export async function POST(req) {
  try {
        // ✅ ENV DEBUG — paste it here
    console.log(
      "KEY EXISTS:",
      !!process.env.OPENAI_API_KEY
    );

    const body = await req.json();
    console.log("BODY:", body);

    const { articleId, content } = body;

    if (!articleId || !content) {
      return NextResponse.json(
        { error: "Missing articleId or content" },
        { status: 400 }
      );
    }

      // ✅ TEMP generation
    const generatedSummary =
      await mockGenerateArticleSummary(content);

    const supabase = await createSupabaseServerClient();

const { data, error } = await supabase
  .from("article_generated_summaries")
  .upsert(
    {
      article_id: articleId,
      summary_text: generatedSummary.text,
      summary_equations: generatedSummary.equations,
      approved: false,
    },
    {
      onConflict: "article_id",
    }
  )
  .select("id, article_id, summary_text, summary_equations, approved")
  .single();

  console.log("UPSERT RESULT:", data);


    if (error) throw error;

 return NextResponse.json({
  id: data.id,
  text: data.summary_text,
  equations: data.summary_equations,
});

  } catch (err) {
    console.error("GENERATE SUMMARY ERROR:", err);

    return NextResponse.json(
      { error: "Failed to generate summary" },
      { status: 500 }
    );
  }
}
