import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY || "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, referral_code } = body;

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    // If no Supabase configured, return mock success (dev mode)
    if (!supabaseUrl || !supabaseKey) {
      const position = Math.floor(Math.random() * 500) + 800;
      return NextResponse.json({
        success: true,
        position,
        referral_code: email.split("@")[0].toLowerCase().slice(0, 6),
        mock: true,
      });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Check if email already exists
    const { data: existing } = await supabase
      .from("waitlist")
      .select("position, referral_code")
      .eq("email", email.toLowerCase())
      .maybeSingle();

    if (existing) {
      return NextResponse.json({
        success: true,
        position: existing.position,
        referral_code: existing.referral_code,
        existing: true,
      });
    }

    // Get current count for position
    const { count } = await supabase
      .from("waitlist")
      .select("*", { count: "exact", head: true });

    const position = (count || 0) + 1;

    // Generate referral code
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    const domain = email.split("@")[0].replace(/[^a-z0-9]/gi, "").slice(0, 4);
    const suffix = Array.from({ length: 4 }, () =>
      chars[Math.floor(Math.random() * chars.length)]
    ).join("");
    const newReferralCode = `${domain}${suffix}`;

    // Insert new entry
    const { error: insertError } = await supabase.from("waitlist").insert({
      email: email.toLowerCase(),
      referral_code: newReferralCode,
      referred_by: referral_code || null,
      position,
    });

    if (insertError) {
      console.error("Insert error:", insertError);
      return NextResponse.json(
        { error: "Could not join waitlist" },
        { status: 500 }
      );
    }

    // If referred, reward referrer (move them up by ~500 spots)
    if (referral_code) {
      const { data: referrer } = await supabase
        .from("waitlist")
        .select("id, position")
        .eq("referral_code", referral_code)
        .maybeSingle();

      if (referrer && referrer.position > 500) {
        await supabase
          .from("waitlist")
          .update({ position: Math.max(1, referrer.position - 500) })
          .eq("id", referrer.id);
      }
    }

    return NextResponse.json({
      success: true,
      position,
      referral_code: newReferralCode,
    });
  } catch (err) {
    console.error("Waitlist error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
