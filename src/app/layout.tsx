import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKH決済",
  description: "SKH各種決済サービス",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
