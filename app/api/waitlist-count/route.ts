import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY || "";

// Seed starting number
const SEED_COUNT = 2400;

export async function GET() {
  try {
    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({ count: SEED_COUNT });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    const { count } = await supabase
      .from("waitlist")
      .select("*", { count: "exact", head: true });

    return NextResponse.json({ count: SEED_COUNT + (count || 0) });
  } catch {
    return NextResponse.json({ count: SEED_COUNT });
  }
}
