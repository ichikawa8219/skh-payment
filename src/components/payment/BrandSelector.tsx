"use client";

type Brand = "visa_master" | "jcb_amex";

interface BrandSelectorProps {
  selected: Brand | null;
  onSelect: (brand: Brand) => void;
}

export function BrandSelector({ selected, onSelect }: BrandSelectorProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <span className="text-gold-500 text-sm font-medium tracking-wider uppercase">
          Step 3 : カードブランド
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSelect("visa_master")}
          className={`cursor-pointer rounded-xl p-4 text-center transition-all duration-300 border-2 ${
            selected === "visa_master"
              ? "border-gold-500 bg-gold-500/10 shadow-lg shadow-gold-500/20"
              : "border-navy-600 bg-navy-800/50 hover:border-navy-500"
          }`}
        >
          <div className="text-lg font-bold text-white mb-1">
            Visa / Mastercard
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-400">
            <span className="text-2xl font-bold text-blue-400">V</span>
            <span className="text-2xl font-bold text-orange-400">M</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelect("jcb_amex")}
          className={`cursor-pointer rounded-xl p-4 text-center transition-all duration-300 border-2 ${
            selected === "jcb_amex"
              ? "border-gold-500 bg-gold-500/10 shadow-lg shadow-gold-500/20"
              : "border-navy-600 bg-navy-800/50 hover:border-navy-500"
          }`}
        >
          <div className="text-lg font-bold text-white mb-1">
            JCB / AMEX
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-400">
            <span className="text-2xl font-bold text-green-400">J</span>
            <span className="text-2xl font-bold text-sky-400">A</span>
          </div>
        </button>
      </div>
    </div>
  );
}
