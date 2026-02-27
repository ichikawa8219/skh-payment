import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

async function requireAuth() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: true, supabase };
  }
  return { error: false, supabase, user };
}

export async function POST(request: NextRequest) {
  const { error, supabase } = await requireAuth();
  if (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const {
    service_id,
    amount,
    label,
    visa_master_url,
    jcb_amex_url,
    sort_order = 0,
  } = body;

  if (!service_id || !amount || !label || !visa_master_url || !jcb_amex_url) {
    return NextResponse.json(
      { error: "必須項目が不足しています" },
      { status: 400 }
    );
  }

  const { data, error: dbError } = await supabase
    .from("payment_links")
    .insert({
      service_id,
      amount,
      label: label.trim(),
      visa_master_url: visa_master_url.trim(),
      jcb_amex_url: jcb_amex_url.trim(),
      sort_order,
    })
    .select()
    .single();

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const { error, supabase } = await requireAuth();
  if (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { id, ...updates } = body;

  if (!id) {
    return NextResponse.json({ error: "IDが必要です" }, { status: 400 });
  }

  const { data, error: dbError } = await supabase
    .from("payment_links")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function DELETE(request: NextRequest) {
  const { error, supabase } = await requireAuth();
  if (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { id } = body;

  if (!id) {
    return NextResponse.json({ error: "IDが必要です" }, { status: 400 });
  }

  const { error: dbError } = await supabase
    .from("payment_links")
    .delete()
    .eq("id", id);

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
