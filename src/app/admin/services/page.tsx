"use client";

import { useEffect, useState, useCallback } from "react";
import type { Service, PaymentLink } from "@/lib/types";
import { ServiceEditor } from "@/components/admin/ServiceEditor";

type ServiceWithLinks = Service & { payment_links: PaymentLink[] };

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceWithLinks[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/services");
    const data = await res.json();
    setServices(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">サービス管理</h1>

      {loading ? (
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin w-6 h-6 border-2 border-gold-500 border-t-transparent rounded-full" />
        </div>
      ) : (
        <ServiceEditor services={services} onRefresh={fetchServices} />
      )}
    </div>
  );
}
