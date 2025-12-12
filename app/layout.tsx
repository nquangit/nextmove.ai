import type { Metadata } from "next";
import { Geist, Geist_Mono, Trade_Winds } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./contexts/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display font for branding/titles - Trade Winds for a bold, readable look
const tradeWinds = Trade_Winds({
  variable: "--font-trade-winds",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "NextMove.AI - Play Against Stockfish",
  description: "Play chess against the powerful Stockfish AI engine or with a friend locally",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${tradeWinds.variable} antialiased`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
