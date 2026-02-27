import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { Service, PaymentLink } from "@/lib/types";
import { PaymentPageClient } from "./PaymentPageClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function PaymentPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: service } = await supabase
    .from("services")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single<Service>();

  if (!service) {
    notFound();
  }

  const { data: links } = await supabase
    .from("payment_links")
    .select("*")
    .eq("service_id", service.id)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .returns<PaymentLink[]>();

  return <PaymentPageClient service={service} links={links || []} />;
}
