'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import React from 'react';

export default function MainLayoutWrapper({
  children,
  session,
}: {
  children: React.ReactNode;
  session: any;
}) {
  const pathname = usePathname();
  const [cartCount, setCartCount] = React.useState(0);
  const [isBouncing, setIsBouncing] = React.useState(false);

  React.useEffect(() => {
    const updateCartCount = () => {
      try {
        const cartStr = localStorage.getItem('jagoan-kue-cart');
        if (cartStr) {
          const cart = JSON.parse(cartStr);
          const count = cart.reduce((sum: number, item: any) => sum + (item.quantity || 1), 0);
          setCartCount(prev => {
            if (count > prev) {
              setIsBouncing(true);
              setTimeout(() => setIsBouncing(false), 300);
            }
            return count;
          });
        } else {
          setCartCount(0);
        }
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    };

    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    return () => window.removeEventListener('cartUpdated', updateCartCount);
  }, []);
  
  // Hide navbar and footer on auth pages and admin pages
  const hideNavAndFooter = 
    pathname === '/login' || 
    pathname === '/register' || 
    pathname.startsWith('/admin');

  if (hideNavAndFooter) {
    return <>{children}</>;
  }

  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav style={{ backgroundColor: "var(--brown-dark)" }} className="sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Hamburger Button (Mobile Only) */}
            <button 
              className="md:hidden text-white hover:text-pink transition"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold text-pink font-display">
              Jagoan Kue
            </Link>
          </div>

          {/* Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-white hover:opacity-80 text-sm font-medium">Beranda</Link>
            <Link href="/products" className="text-white hover:opacity-80 text-sm font-medium">Katalog</Link>
            <Link href="/orders" className="text-white hover:opacity-80 text-sm font-medium">Pesanan</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link href="/cart" className={`relative flex items-center gap-2 px-3 py-2 md:px-4 md:py-2 rounded-lg text-sm font-semibold text-white bg-pink hover:bg-[#E06488] transition ${isBouncing ? 'animate-bump' : ''}`}>
              🛒 <span className="hidden md:inline">Keranjang</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-brown-dark text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>
            {session?.user ? (
              <Link href="/profile" className="px-3 py-2 md:px-4 md:py-2 rounded-lg border text-sm font-semibold text-white border-white hover:bg-white hover:text-gray-900 transition">
                {session.user.name || "Profile"}
              </Link>
            ) : (
              <Link href="/login" className="px-3 py-2 md:px-4 md:py-2 rounded-lg border text-sm font-semibold text-white border-white hover:bg-white hover:text-gray-900 transition">
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 border-t border-white/10 mt-4 space-y-2">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-2 py-2 text-white hover:bg-white/10 rounded-lg text-sm font-medium">Beranda</Link>
            <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className="block px-2 py-2 text-white hover:bg-white/10 rounded-lg text-sm font-medium">Katalog</Link>
            <Link href="/orders" onClick={() => setIsMobileMenuOpen(false)} className="block px-2 py-2 text-white hover:bg-white/10 rounded-lg text-sm font-medium">Pesanan</Link>
          </div>
        )}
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
              <a href="#" className="opacity-70 hover:opacity-100 transition">📸</a>
              <a href="#" className="opacity-70 hover:opacity-100 transition">🎵</a>
              <a href="#" className="opacity-70 hover:opacity-100 transition">💬</a>
              <a href="#" className="opacity-70 hover:opacity-100 transition">👤</a>
            </div>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="font-semibold mb-4">Layanan</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><Link href="/products" className="hover:opacity-100 transition">Katalog Kue</Link></li>
              <li><Link href="#" className="hover:opacity-100 transition">Kue Custom</Link></li>
              <li><Link href="#" className="hover:opacity-100 transition">Hampers</Link></li>
              <li><Link href="#" className="hover:opacity-100 transition">Catering</Link></li>
            </ul>
          </div>

          {/* Selengkapnya */}
          <div>
            <h4 className="font-semibold mb-4">Selengkapnya</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><Link href="#" className="hover:opacity-100 transition">Tentang Kami</Link></li>
              <li><Link href="#" className="hover:opacity-100 transition">Blog</Link></li>
              <li><Link href="#" className="hover:opacity-100 transition">Karir</Link></li>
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
    </>
  );
}
