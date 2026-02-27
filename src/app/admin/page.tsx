"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";

interface DashboardData {
  totalCustomers: number;
  totalLogs: number;
  ocJoined: number;
  recentLogs: Array<{
    id: string;
    amount: number;
    card_brand: string;
    clicked_at: string;
    customers: { name: string; line_name: string };
    services: { name: string };
  }>;
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!data) return null;

  const stats = [
    {
      label: "顧客数",
      value: data.totalCustomers,
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      label: "決済クリック数",
      value: data.totalLogs,
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
    },
    {
      label: "OC参加済み",
      value: data.ocJoined,
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-white">ダッシュボード</h1>

      {/* 統計カード */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gold-500/10 text-gold-500">
                {stat.icon}
              </div>
              <div>
                <p className="text-sm text-slate-400">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* 直近の決済ログ */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">
          直近の決済クリック
        </h2>
        <Card className="overflow-hidden p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-navy-700">
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
                  日時
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
                  顧客
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
                  サービス
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
                  金額
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
                  ブランド
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-700/50">
              {data.recentLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-slate-500"
                  >
                    まだ決済ログがありません
                  </td>
                </tr>
              ) : (
                data.recentLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-navy-700/30">
                    <td className="px-6 py-3 text-sm text-slate-300">
                      {new Date(log.clicked_at).toLocaleString("ja-JP")}
                    </td>
                    <td className="px-6 py-3 text-sm">
                      <div className="text-white">{log.customers.name}</div>
                      <div className="text-xs text-slate-500">
                        @{log.customers.line_name}
                      </div>
                    </td>
                    <td className="px-6 py-3 text-sm text-slate-300">
                      {log.services.name}
                    </td>
                    <td className="px-6 py-3 text-sm text-white font-medium">
                      {log.amount.toLocaleString()}円
                    </td>
                    <td className="px-6 py-3 text-sm">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          log.card_brand === "visa_master"
                            ? "bg-blue-500/10 text-blue-400"
                            : "bg-green-500/10 text-green-400"
                        }`}
                      >
                        {log.card_brand === "visa_master"
                          ? "Visa/Master"
                          : "JCB/AMEX"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
