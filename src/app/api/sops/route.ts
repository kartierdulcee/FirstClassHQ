import { NextResponse } from "next/server";
import { sopLibrary } from "@/data/mock-data";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return NextResponse.json({ data: sopLibrary, source: "static" });
  }

  const { data, error } = await supabase
    .from("sops")
    .select("id, title, description, checklist")
    .order("title", { ascending: true })
    .limit(50);

  if (error) {
    return NextResponse.json(
      { error: error.message, data: sopLibrary, source: "fallback" },
      { status: 200 },
    );
  }

  return NextResponse.json({ data, source: "supabase" });
}
