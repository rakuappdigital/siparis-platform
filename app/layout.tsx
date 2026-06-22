import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SiparişApp — Küçük İşletmeler İçin Dijital Sipariş Platformu",
  description:
    "Müşterileriniz telefonundan sipariş versin. Tekel, bakkal, market, cafe — hepsi için tek platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
