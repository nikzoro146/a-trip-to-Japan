import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: "swap"
});

const notoJp = Noto_Sans_JP({ 
  subsets: ["latin"], 
  variable: "--font-noto-jp",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Nihon Guide | Твой гид по Японии",
  description: "Создай идеальный маршрут, узнай о традициях и инфраструктуре Японии.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${notoJp.variable}`}>
      <body className="font-sans bg-tatami-50 text-indigo-900 antialiased">
        {children}
      </body>
    </html>
  );
}