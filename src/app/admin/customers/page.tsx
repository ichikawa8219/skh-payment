"use client";

import { useEffect, useState, useCallback } from "react";
import type { Customer } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { CustomerTable } from "@/components/admin/CustomerTable";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const limit = 50;

  const fetchCustomers = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    if (search) params.set("search", search);

    const res = await fetch(`/api/customers?${params}`);
    const data = await res.json();
    setCustomers(data.data || []);
    setTotal(data.total || 0);
    setLoading(false);
  }, [page, search]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handleToggleOC = async (id: string, value: boolean) => {
    await fetch("/api/customers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, openchat_joined: value }),
    });
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              openchat_joined: value,
              openchat_joined_at: value ? new Date().toISOString() : null,
            }
          : c
      )
    );
  };

  const handleUpdateNotes = async (id: string, notes: string) => {
    await fetch("/api/customers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, admin_notes: notes }),
    });
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, admin_notes: notes } : c))
    );
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">顧客管理</h1>
        <span className="text-slate-400 text-sm">{total}件</span>
      </div>

      {/* 検索 */}
      <div className="max-w-md">
        <Input
          placeholder="名前・LINE名で検索..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {/* テーブル */}
      <Card className="p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin w-6 h-6 border-2 border-gold-500 border-t-transparent rounded-full" />
          </div>
        ) : (
          <CustomerTable
            customers={customers}
            onToggleOC={handleToggleOC}
            onUpdateNotes={handleUpdateNotes}
          />
        )}
      </Card>

      {/* ページネーション */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 rounded-lg text-sm bg-navy-800 text-slate-300 disabled:opacity-50 cursor-pointer"
          >
            前へ
          </button>
          <span className="text-sm text-slate-400">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 rounded-lg text-sm bg-navy-800 text-slate-300 disabled:opacity-50 cursor-pointer"
          >
            次へ
          </button>
        </div>
      )}
    </div>
  );
}
