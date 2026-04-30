'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminSidebar({ 
  isOpen = false, 
  onClose = () => {} 
}: { 
  isOpen?: boolean; 
  onClose?: () => void;
}) {
  const pathname = usePathname();

  const getLinkClass = (path: string, exact = false) => {
    const isActive = exact ? pathname === path : pathname.startsWith(path);
    if (isActive) {
      return "flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-semibold text-white bg-pink shadow-[0_4px_12px_rgba(232,88,122,0.3)] mb-0.5 transition";
    }
    return "flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-white/60 hover:bg-white/10 hover:text-white mb-0.5 transition";
  };

  return (
    <aside className={`w-[220px] bg-brown-dark min-h-screen fixed top-0 left-0 flex flex-col z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
      <div className="p-6 pb-5 border-b border-white/10 flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-extrabold text-pink">Jagoan Kue</h2>
          <p className="text-[11px] text-white/40 mt-1">admin panel</p>
        </div>
        <button className="md:hidden text-white/60 hover:text-white" onClick={onClose}>
          ✕
        </button>
      </div>

      <nav className="flex-1 p-4 px-3 overflow-y-auto">
        <p className="text-[10px] font-bold text-white/30 tracking-[1.2px] uppercase px-2.5 mb-2">Utama</p>
        <Link href="/admin" className={getLinkClass('/admin', true)}>
          <span className="w-5 text-center text-base">⊞</span> Dashboard
        </Link>
        <Link href="/admin/orders" className={getLinkClass('/admin/orders')}>
          <span className="w-5 text-center text-base">📋</span> Pesanan
        </Link>
        <Link href="/admin/products" className={getLinkClass('/admin/products')}>
          <span className="w-5 text-center text-base">🎂</span> Produk
        </Link>
        <Link href="/admin/categories" className={getLinkClass('/admin/categories')}>
          <span className="w-5 text-center text-base">🏷️</span> Kategori
        </Link>
        <Link href="/admin/customers" className={getLinkClass('/admin/customers')}>
          <span className="w-5 text-center text-base">👤</span> Pelanggan
        </Link>

        <p className="text-[10px] font-bold text-white/30 tracking-[1.2px] uppercase px-2.5 mt-5 mb-2">Laporan</p>
        <Link href="/admin/analytics" className={getLinkClass('/admin/analytics')}>
          <span className="w-5 text-center text-base">📈</span> Analisis
        </Link>
        <Link href="/admin/finance" className={getLinkClass('/admin/finance')}>
          <span className="w-5 text-center text-base">💰</span> Keuangan
        </Link>

        <p className="text-[10px] font-bold text-white/30 tracking-[1.2px] uppercase px-2.5 mt-5 mb-2">Sistem</p>
        <Link href="/admin/settings" className={getLinkClass('/admin/settings')}>
          <span className="w-5 text-center text-base">⚙</span> Pengaturan
        </Link>
      </nav>

      <div className="p-4 border-t border-white/10 flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-full bg-pink text-white text-[13px] font-bold flex items-center justify-center shrink-0">AD</div>
        <div className="flex-1 overflow-hidden">
          <p className="text-[13px] font-bold text-white truncate">Admin</p>
          <p className="text-[11px] text-white/45 truncate">Super admin</p>
        </div>
        <form action="/api/auth/signout" method="POST">
          <button type="submit" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-pink text-white flex items-center justify-center transition" title="Logout">🚪</button>
        </form>
      </div>
    </aside>
  );
}
