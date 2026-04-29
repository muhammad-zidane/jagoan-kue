import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Link from "next/link";
// import { auth } from "@/auth"; // Once we have Auth.js working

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
  // const session = await auth(); // mock session for now
  const session = { user: null }; // Mocked as unauthenticated for UI testing

  return (
    <html lang="id">
      <body className={`${jakarta.variable} ${playfair.variable} antialiased bg-white`}>
        {/* NAVBAR */}
        <nav style={{ backgroundColor: "var(--brown-dark)" }} className="sticky top-0 z-50 px-6 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold text-pink font-display">
              Jagoan Kue
            </Link>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-white hover:opacity-80 text-sm font-medium">Beranda</Link>
              <Link href="/products" className="text-white hover:opacity-80 text-sm font-medium">Katalog</Link>
              <Link href="/orders" className="text-white hover:opacity-80 text-sm font-medium">Pesanan</Link>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Link href="/cart" className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-pink">
                🛒 Keranjang
              </Link>
              {session?.user ? (
                <Link href="/profile" className="px-4 py-2 rounded-lg border text-sm font-semibold text-white border-white hover:bg-white hover:text-gray-900 transition">
                  {/* @ts-ignore */}
                  {session.user.name || "Profile"}
                </Link>
              ) : (
                <Link href="/login" className="px-4 py-2 rounded-lg border text-sm font-semibold text-white border-white hover:bg-white hover:text-gray-900 transition">
                  Login
                </Link>
              )}
            </div>
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* FOOTER */}
        <footer style={{ backgroundColor: "var(--brown-dark)" }} className="text-white py-14 px-6 mt-0">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <h3 className="text-xl font-bold mb-2 text-pink font-display">Jagoan Kue</h3>
              <p className="text-sm opacity-70 mb-4">Menyediakan kue dengan cinta sejak 2023</p>
              <div className="flex gap-4 text-lg">
                <a href="#" className="opacity-70 hover:opacity-100">📸</a>
                <a href="#" className="opacity-70 hover:opacity-100">🎵</a>
                <a href="#" className="opacity-70 hover:opacity-100">💬</a>
                <a href="#" className="opacity-70 hover:opacity-100">👤</a>
              </div>
            </div>

            {/* Layanan */}
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-sm opacity-70">
                <li><Link href="#" className="hover:opacity-100">Katalog Kue</Link></li>
                <li><Link href="#" className="hover:opacity-100">Kue Custom</Link></li>
                <li><Link href="#" className="hover:opacity-100">Hampers</Link></li>
                <li><Link href="#" className="hover:opacity-100">Catering</Link></li>
              </ul>
            </div>

            {/* Selengkapnya */}
            <div>
              <h4 className="font-semibold mb-4">Selengkapnya</h4>
              <ul className="space-y-2 text-sm opacity-70">
                <li><Link href="#" className="hover:opacity-100">Tentang Kami</Link></li>
                <li><Link href="#" className="hover:opacity-100">Blog</Link></li>
                <li><Link href="#" className="hover:opacity-100">Karir</Link></li>
              </ul>
            </div>

            {/* Kontak */}
            <div>
              <h4 className="font-semibold mb-4">Kontak Kami</h4>
              <ul className="space-y-2 text-sm opacity-70">
                <li>0822-8320-3385</li>
                <li>muhammadzidane253@gmail.com</li>
                <li>Payakumbuh, Sumatera Barat</li>
              </ul>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
