import { createServiceClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, line_name, service_id, amount, card_brand } = body;

    // バリデーション
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "名前は必須です" }, { status: 400 });
    }
    if (
      !line_name ||
      typeof line_name !== "string" ||
      line_name.trim().length === 0
    ) {
      return NextResponse.json(
        { error: "LINE名は必須です" },
        { status: 400 }
      );
    }
    if (!service_id || typeof service_id !== "string") {
      return NextResponse.json(
        { error: "サービスIDが不正です" },
        { status: 400 }
      );
    }
    if (!amount || typeof amount !== "number" || amount <= 0) {
      return NextResponse.json({ error: "金額が不正です" }, { status: 400 });
    }
    if (!["visa_master", "jcb_amex"].includes(card_brand)) {
      return NextResponse.json(
        { error: "カードブランドが不正です" },
        { status: 400 }
      );
    }

    // サニタイズ
    const sanitizedName = name.trim().slice(0, 100);
    const sanitizedLineName = line_name.trim().slice(0, 100);

    const supabase = createServiceClient();

    // 顧客を検索 or 作成
    const { data: existingCustomer } = await supabase
      .from("customers")
      .select("id")
      .eq("name", sanitizedName)
      .eq("line_name", sanitizedLineName)
      .single();

    let customerId: string;

    if (existingCustomer) {
      customerId = existingCustomer.id;
    } else {
      const { data: newCustomer, error: customerError } = await supabase
        .from("customers")
        .insert({ name: sanitizedName, line_name: sanitizedLineName })
        .select("id")
        .single();

      if (customerError || !newCustomer) {
        console.error("Customer creation error:", customerError);
        return NextResponse.json(
          { error: "顧客情報の保存に失敗しました" },
          { status: 500 }
        );
      }
      customerId = newCustomer.id;
    }

    // 決済ログを保存
    const { error: logError } = await supabase.from("payment_logs").insert({
      customer_id: customerId,
      service_id,
      amount,
      card_brand,
    });

    if (logError) {
      console.error("Payment log error:", logError);
      return NextResponse.json(
        { error: "決済ログの保存に失敗しました" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, customer_id: customerId });
  } catch {
    return NextResponse.json(
      { error: "サーバーエラーが発生しました" },
      { status: 500 }
    );
  }
}
