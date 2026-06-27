import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nuovoskin.clinic"),
  title: "NUOVO SKIN — клініка естетичної дерматології та косметології",
  description:
    "NUOVO SKIN — клініка естетичної дерматології та косметології у Києві.",
  icons: { icon: "/img/logo.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
