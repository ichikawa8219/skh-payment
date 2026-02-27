import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [
    { count: totalCustomers },
    { count: totalLogs },
    { count: ocJoined },
    { data: recentLogs },
  ] = await Promise.all([
    supabase.from("customers").select("*", { count: "exact", head: true }),
    supabase.from("payment_logs").select("*", { count: "exact", head: true }),
    supabase
      .from("customers")
      .select("*", { count: "exact", head: true })
      .eq("openchat_joined", true),
    supabase
      .from("payment_logs")
      .select("*, customers(name, line_name), services(name)")
      .order("clicked_at", { ascending: false })
      .limit(10),
  ]);

  return NextResponse.json({
    totalCustomers: totalCustomers || 0,
    totalLogs: totalLogs || 0,
    ocJoined: ocJoined || 0,
    recentLogs: recentLogs || [],
  });
}
