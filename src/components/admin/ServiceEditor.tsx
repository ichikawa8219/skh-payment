"use client";

import { useState } from "react";
import type { PaymentLink, Service } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

type ServiceWithLinks = Service & { payment_links: PaymentLink[] };

interface ServiceEditorProps {
  services: ServiceWithLinks[];
  onRefresh: () => void;
}

export function ServiceEditor({ services, onRefresh }: ServiceEditorProps) {
  const [editingService, setEditingService] = useState<string | null>(null);
  const [newService, setNewService] = useState(false);
  const [form, setForm] = useState({ slug: "", name: "", description: "" });
  const [linkForm, setLinkForm] = useState({
    service_id: "",
    amount: "",
    label: "",
    visa_master_url: "",
    jcb_amex_url: "",
  });
  const [addingLinkFor, setAddingLinkFor] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCreateService = async () => {
    setLoading(true);
    await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setNewService(false);
    setForm({ slug: "", name: "", description: "" });
    setLoading(false);
    onRefresh();
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    await fetch("/api/services", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, is_active: !isActive }),
    });
    onRefresh();
  };

  const handleUpdateService = async (id: string) => {
    setLoading(true);
    await fetch("/api/services", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...form }),
    });
    setEditingService(null);
    setLoading(false);
    onRefresh();
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm("このサービスを削除しますか？関連する決済リンクも削除されます。")) return;
    await fetch("/api/services", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    onRefresh();
  };

  const handleAddLink = async () => {
    if (!addingLinkFor) return;
    setLoading(true);
    await fetch("/api/payment-links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...linkForm,
        service_id: addingLinkFor,
        amount: parseInt(linkForm.amount),
      }),
    });
    setAddingLinkFor(null);
    setLinkForm({
      service_id: "",
      amount: "",
      label: "",
      visa_master_url: "",
      jcb_amex_url: "",
    });
    setLoading(false);
    onRefresh();
  };

  const handleToggleLinkActive = async (id: string, isActive: boolean) => {
    await fetch("/api/payment-links", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, is_active: !isActive }),
    });
    onRefresh();
  };

  const handleDeleteLink = async (id: string) => {
    if (!confirm("この決済リンクを削除しますか？")) return;
    await fetch("/api/payment-links", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    onRefresh();
  };

  return (
    <div className="space-y-6">
      {/* 新規サービス追加 */}
      {!newService ? (
        <Button onClick={() => setNewService(true)} size="sm">
          + サービス追加
        </Button>
      ) : (
        <Card>
          <h3 className="text-white font-semibold mb-4">新規サービス作成</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <Input
              label="Slug (URL)"
              placeholder="ai-engineer"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
            <Input
              label="サービス名"
              placeholder="AIエンジニア講座"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Input
              label="説明（任意）"
              placeholder="サービスの説明"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleCreateService} loading={loading} size="sm">
              作成
            </Button>
            <Button
              variant="ghost"
              onClick={() => setNewService(false)}
              size="sm"
            >
              キャンセル
            </Button>
          </div>
        </Card>
      )}

      {/* サービス一覧 */}
      {services.map((service) => (
        <Card key={service.id}>
          <div className="flex items-start justify-between mb-4">
            <div>
              {editingService === service.id ? (
                <div className="space-y-2">
                  <Input
                    label="Slug"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  />
                  <Input
                    label="名前"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <Input
                    label="説明"
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleUpdateService(service.id)}
                      loading={loading}
                      size="sm"
                    >
                      保存
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => setEditingService(null)}
                      size="sm"
                    >
                      キャンセル
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-white">
                      {service.name}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        service.is_active
                          ? "bg-green-500/10 text-green-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {service.is_active ? "有効" : "無効"}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 mt-1">
                    /payment/{service.slug}
                  </p>
                  {service.description && (
                    <p className="text-sm text-slate-500 mt-1">
                      {service.description}
                    </p>
                  )}
                </>
              )}
            </div>
            {editingService !== service.id && (
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditingService(service.id);
                    setForm({
                      slug: service.slug,
                      name: service.name,
                      description: service.description || "",
                    });
                  }}
                >
                  編集
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    handleToggleActive(service.id, service.is_active)
                  }
                >
                  {service.is_active ? "無効化" : "有効化"}
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDeleteService(service.id)}
                >
                  削除
                </Button>
              </div>
            )}
          </div>

          {/* 決済リンク一覧 */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-slate-400">
                決済リンク ({service.payment_links.length}件)
              </h4>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setAddingLinkFor(service.id);
                  setLinkForm({
                    service_id: service.id,
                    amount: "",
                    label: "",
                    visa_master_url: "",
                    jcb_amex_url: "",
                  });
                }}
              >
                + リンク追加
              </Button>
            </div>

            {/* 新規リンク追加フォーム */}
            {addingLinkFor === service.id && (
              <div className="bg-navy-900/50 rounded-xl p-4 mb-3 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label="金額（円）"
                    type="number"
                    placeholder="770000"
                    value={linkForm.amount}
                    onChange={(e) =>
                      setLinkForm({ ...linkForm, amount: e.target.value })
                    }
                  />
                  <Input
                    label="表示ラベル"
                    placeholder="77万円"
                    value={linkForm.label}
                    onChange={(e) =>
                      setLinkForm({ ...linkForm, label: e.target.value })
                    }
                  />
                </div>
                <Input
                  label="Visa/Master URL"
                  placeholder="https://credit.j-payment.co.jp/..."
                  value={linkForm.visa_master_url}
                  onChange={(e) =>
                    setLinkForm({
                      ...linkForm,
                      visa_master_url: e.target.value,
                    })
                  }
                />
                <Input
                  label="JCB/AMEX URL"
                  placeholder="https://credit.j-payment.co.jp/..."
                  value={linkForm.jcb_amex_url}
                  onChange={(e) =>
                    setLinkForm({
                      ...linkForm,
                      jcb_amex_url: e.target.value,
                    })
                  }
                />
                <div className="flex gap-2">
                  <Button onClick={handleAddLink} loading={loading} size="sm">
                    追加
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setAddingLinkFor(null)}
                    size="sm"
                  >
                    キャンセル
                  </Button>
                </div>
              </div>
            )}

            {/* リンクテーブル */}
            {service.payment_links.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-navy-600">
                      <th className="py-2 px-3 text-left text-xs text-slate-500">
                        ラベル
                      </th>
                      <th className="py-2 px-3 text-left text-xs text-slate-500">
                        金額
                      </th>
                      <th className="py-2 px-3 text-left text-xs text-slate-500">
                        状態
                      </th>
                      <th className="py-2 px-3 text-right text-xs text-slate-500">
                        操作
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-700/30">
                    {service.payment_links
                      .sort((a, b) => a.sort_order - b.sort_order)
                      .map((link) => (
                        <tr key={link.id}>
                          <td className="py-2 px-3 text-white">
                            {link.label}
                          </td>
                          <td className="py-2 px-3 text-slate-300">
                            {link.amount.toLocaleString()}円
                          </td>
                          <td className="py-2 px-3">
                            <span
                              className={`text-xs ${
                                link.is_active
                                  ? "text-green-400"
                                  : "text-red-400"
                              }`}
                            >
                              {link.is_active ? "有効" : "無効"}
                            </span>
                          </td>
                          <td className="py-2 px-3 text-right">
                            <button
                              onClick={() =>
                                handleToggleLinkActive(
                                  link.id,
                                  link.is_active
                                )
                              }
                              className="text-xs text-slate-400 hover:text-white mr-3 cursor-pointer"
                            >
                              {link.is_active ? "無効化" : "有効化"}
                            </button>
                            <button
                              onClick={() => handleDeleteLink(link.id)}
                              className="text-xs text-red-400 hover:text-red-300 cursor-pointer"
                            >
                              削除
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Card>
      ))}

      {services.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          サービスがまだ登録されていません
        </div>
      )}
    </div>
  );
}
