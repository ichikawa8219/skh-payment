"use client";

import type { PaymentLink } from "@/lib/types";

interface AmountSelectorProps {
  links: PaymentLink[];
  selectedId: string | null;
  onSelect: (link: PaymentLink) => void;
}

export function AmountSelector({
  links,
  selectedId,
  onSelect,
}: AmountSelectorProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <span className="text-gold-500 text-sm font-medium tracking-wider uppercase">
          Step 2 : お支払い金額
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {links.map((link) => {
          const isSelected = selectedId === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onSelect(link)}
              className={`relative group cursor-pointer rounded-xl p-4 text-center transition-all duration-300 border-2 ${
                isSelected
                  ? "border-gold-500 bg-gold-500/10 shadow-lg shadow-gold-500/20"
                  : "border-navy-600 bg-navy-800/50 hover:border-navy-500 hover:bg-navy-700/50"
              }`}
            >
              {isSelected && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-navy-950"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
              <div
                className={`text-xl font-bold ${
                  isSelected ? "text-gold-400" : "text-white"
                }`}
              >
                {link.label}
              </div>
              <div className="text-xs text-slate-400 mt-1">
                {link.amount.toLocaleString()}円
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
