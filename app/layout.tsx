import type { Metadata } from "next";
import { Kalam, Kosugi_Maru } from "next/font/google";
import "./globals.css";

const kalam = Kalam({
  weight: ['400', '700'],
  variable: "--font-kalam",
  subsets: ["latin"],
});

const kosugiMaru = Kosugi_Maru({
  weight: '400',
  variable: "--font-kosugi",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: "にっぽんぺでぃあ - Japonicapedia",
  description: "日本の都道府県を手描き風イラストで楽しく紹介",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${kalam.variable} ${kosugiMaru.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
