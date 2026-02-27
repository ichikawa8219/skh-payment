"use client";

import { useState } from "react";
import type { Service, PaymentLink } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { CustomerForm } from "@/components/payment/CustomerForm";
import { AmountSelector } from "@/components/payment/AmountSelector";
import { BrandSelector } from "@/components/payment/BrandSelector";
import { PaymentButton } from "@/components/payment/PaymentButton";

interface Props {
  service: Service;
  links: PaymentLink[];
}

type Brand = "visa_master" | "jcb_amex";

export function PaymentPageClient({ service, links }: Props) {
  const [name, setName] = useState("");
  const [lineName, setLineName] = useState("");
  const [selectedLink, setSelectedLink] = useState<PaymentLink | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [errors, setErrors] = useState<{ name?: string; lineName?: string }>(
    {}
  );
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: { name?: string; lineName?: string } = {};
    if (!name.trim()) newErrors.name = "お名前を入力してください";
    if (!lineName.trim()) newErrors.lineName = "LINE表示名を入力してください";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate() || !selectedLink || !selectedBrand) return;

    setLoading(true);

    try {
      // 顧客情報と決済ログを保存
      const response = await fetch("/api/payment-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          line_name: lineName.trim(),
          service_id: service.id,
          amount: selectedLink.amount,
          card_brand: selectedBrand,
        }),
      });

      if (!response.ok) {
        throw new Error("保存に失敗しました");
      }

      // J-Paymentのフォームへリダイレクト
      const url =
        selectedBrand === "visa_master"
          ? selectedLink.visa_master_url
          : selectedLink.jcb_amex_url;

      window.location.href = url;
    } catch {
      alert("エラーが発生しました。もう一度お試しください。");
      setLoading(false);
    }
  };

  const isReady = name.trim() && lineName.trim() && selectedLink && selectedBrand;

  return (
    <div className="min-h-screen bg-navy-950 relative overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-md mx-auto px-4 py-8 sm:py-12">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 mb-4">
            <div className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
            <span className="text-gold-500 text-xs font-medium tracking-wider">
              SECURE PAYMENT
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            {service.name}
          </h1>
          {service.description && (
            <p className="text-slate-400 text-sm">{service.description}</p>
          )}
        </div>

        {/* メインカード */}
        <Card glass className="space-y-8">
          <CustomerForm
            name={name}
            lineName={lineName}
            onNameChange={setName}
            onLineNameChange={setLineName}
            errors={errors}
          />

          <AmountSelector
            links={links}
            selectedId={selectedLink?.id || null}
            onSelect={setSelectedLink}
          />

          {selectedLink && (
            <BrandSelector
              selected={selectedBrand}
              onSelect={setSelectedBrand}
            />
          )}

          {selectedBrand && (
            <PaymentButton
              disabled={!isReady}
              loading={loading}
              onClick={handleSubmit}
            />
          )}
        </Card>

        {/* フッター */}
        <div className="text-center mt-8 text-slate-600 text-xs">
          <p>&copy; SKH All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
