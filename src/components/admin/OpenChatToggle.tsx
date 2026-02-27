"use client";

import { useState } from "react";

interface OpenChatToggleProps {
  customerId: string;
  initialValue: boolean;
  onToggle: (id: string, value: boolean) => Promise<void>;
}

export function OpenChatToggle({
  customerId,
  initialValue,
  onToggle,
}: OpenChatToggleProps) {
  const [value, setValue] = useState(initialValue);
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      await onToggle(customerId, !value);
      setValue(!value);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
        value ? "bg-green-500" : "bg-navy-600"
      } ${loading ? "opacity-50" : ""}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          value ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}
