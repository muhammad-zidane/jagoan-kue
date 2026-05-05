import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import MainLayoutWrapper from "./MainLayoutWrapper";
import { auth } from "@/auth";
import { SpeedInsights } from '@vercel/speed-insights/next';

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Jagoan Kue - Kue Lezat Dikirim ke Pintumu",
  description: "Menyediakan kue dengan cinta sejak 2023",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="id">
      <body className={`${jakarta.variable} ${playfair.variable} antialiased bg-white`}>
        <MainLayoutWrapper session={session}>
          {children}
        </MainLayoutWrapper>
        <SpeedInsights />
      </body>
    </html>
  );
}
