"use client";

interface PaymentButtonProps {
  disabled: boolean;
  loading: boolean;
  onClick: () => void;
}

export function PaymentButton({
  disabled,
  loading,
  onClick,
}: PaymentButtonProps) {
  return (
    <div className="space-y-3">
      <button
        type="button"
        disabled={disabled || loading}
        onClick={onClick}
        className={`w-full py-4 px-8 rounded-xl text-lg font-bold transition-all duration-300 cursor-pointer ${
          disabled || loading
            ? "bg-navy-700 text-slate-500 cursor-not-allowed"
            : "bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 hover:from-gold-400 hover:to-gold-500 shadow-lg shadow-gold-500/25 hover:shadow-gold-500/40 hover:scale-[1.02] active:scale-[0.98]"
        }`}
      >
        {loading ? (
          <span className="inline-flex items-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            処理中...
          </span>
        ) : (
          "お支払いへ進む →"
        )}
      </button>

      <div className="flex items-center justify-center gap-2 text-slate-500 text-sm">
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
        安全な決済環境でお支払いいただけます
      </div>
    </div>
  );
}
