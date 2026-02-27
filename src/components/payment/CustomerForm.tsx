"use client";

import { Input } from "@/components/ui/Input";

interface CustomerFormProps {
  name: string;
  lineName: string;
  onNameChange: (value: string) => void;
  onLineNameChange: (value: string) => void;
  errors: { name?: string; lineName?: string };
}

export function CustomerForm({
  name,
  lineName,
  onNameChange,
  onLineNameChange,
  errors,
}: CustomerFormProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        <span className="text-gold-500 text-sm font-medium tracking-wider uppercase">
          Step 1 : お客様情報
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      </div>

      <Input
        label="お名前"
        placeholder="山田 太郎"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        error={errors.name}
        required
      />
      <Input
        label="LINE表示名"
        placeholder="LINEのお名前を入力してください"
        value={lineName}
        onChange={(e) => onLineNameChange(e.target.value)}
        error={errors.lineName}
        required
      />
    </div>
  );
}
