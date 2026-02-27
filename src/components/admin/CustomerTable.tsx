"use client";

import { useState } from "react";
import type { Customer } from "@/lib/types";
import { OpenChatToggle } from "./OpenChatToggle";

interface CustomerTableProps {
  customers: Customer[];
  onToggleOC: (id: string, value: boolean) => Promise<void>;
  onUpdateNotes: (id: string, notes: string) => Promise<void>;
}

export function CustomerTable({
  customers,
  onToggleOC,
  onUpdateNotes,
}: CustomerTableProps) {
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [notesValue, setNotesValue] = useState("");

  const startEditNotes = (customer: Customer) => {
    setEditingNotes(customer.id);
    setNotesValue(customer.admin_notes || "");
  };

  const saveNotes = async (id: string) => {
    await onUpdateNotes(id, notesValue);
    setEditingNotes(null);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-navy-700">
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
              氏名
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
              LINE名
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
              OC参加
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
              登録日
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
              メモ
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-navy-700/50">
          {customers.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                顧客データがありません
              </td>
            </tr>
          ) : (
            customers.map((customer) => (
              <tr key={customer.id} className="hover:bg-navy-700/30">
                <td className="px-6 py-3 text-sm text-white font-medium">
                  {customer.name}
                </td>
                <td className="px-6 py-3 text-sm text-slate-300">
                  {customer.line_name}
                </td>
                <td className="px-6 py-3">
                  <OpenChatToggle
                    customerId={customer.id}
                    initialValue={customer.openchat_joined}
                    onToggle={onToggleOC}
                  />
                </td>
                <td className="px-6 py-3 text-sm text-slate-400">
                  {new Date(customer.created_at).toLocaleDateString("ja-JP")}
                </td>
                <td className="px-6 py-3 text-sm">
                  {editingNotes === customer.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={notesValue}
                        onChange={(e) => setNotesValue(e.target.value)}
                        className="bg-navy-900 border border-navy-600 rounded px-2 py-1 text-white text-sm w-48 focus:outline-none focus:border-gold-500"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveNotes(customer.id);
                          if (e.key === "Escape") setEditingNotes(null);
                        }}
                        autoFocus
                      />
                      <button
                        onClick={() => saveNotes(customer.id)}
                        className="text-green-400 hover:text-green-300 cursor-pointer"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </button>
                      <button
                        onClick={() => setEditingNotes(null)}
                        className="text-slate-400 hover:text-slate-300 cursor-pointer"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => startEditNotes(customer)}
                      className="text-slate-400 hover:text-white cursor-pointer text-left"
                    >
                      {customer.admin_notes || (
                        <span className="text-slate-600 italic">クリックで追加</span>
                      )}
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
