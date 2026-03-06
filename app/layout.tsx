import type { Metadata } from "next";
import { Dancing_Script, Cormorant_Garamond, Italianno } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-dancing",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["italic"],
  variable: "--font-cormorant",
});

const italianno = Italianno({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-italianno",
});

export const metadata: Metadata = {
  title: "포토부스",
  description: "2컷 사진 스트립",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={`${dancing.variable} ${cormorant.variable} ${italianno.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
