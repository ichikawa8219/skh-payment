import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export function Card({
  glass = false,
  className = "",
  children,
  ...props
}: CardProps) {
  const baseStyle = glass
    ? "bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl"
    : "bg-navy-800 border border-navy-700";

  return (
    <div className={`rounded-2xl p-6 ${baseStyle} ${className}`} {...props}>
      {children}
    </div>
  );
}
