import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-cream font-sans text-text-dark">
      {/* SIDEBAR */}
      <aside className="w-[220px] bg-brown-dark min-h-screen fixed top-0 left-0 flex flex-col z-50">
        <div className="p-6 pb-5 border-b border-white/10">
          <h2 className="font-display text-xl font-extrabold text-pink">Jagoan Kue</h2>
          <p className="text-[11px] text-white/40 mt-1">admin panel</p>
        </div>

        <nav className="flex-1 p-4 px-3 overflow-y-auto">
          <p className="text-[10px] font-bold text-white/30 tracking-[1.2px] uppercase px-2.5 mb-2">Utama</p>
          <Link href="/admin" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-semibold text-white bg-pink shadow-[0_4px_12px_rgba(232,88,122,0.3)] mb-0.5 transition">
            <span className="w-5 text-center text-base">⊞</span> Dashboard
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-white/60 hover:bg-white/10 hover:text-white mb-0.5 transition">
            <span className="w-5 text-center text-base">📋</span> Pesanan
          </Link>
          <Link href="/admin/products" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-white/60 hover:bg-white/10 hover:text-white mb-0.5 transition">
            <span className="w-5 text-center text-base">🎂</span> Produk
          </Link>
          <Link href="/admin/categories" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-white/60 hover:bg-white/10 hover:text-white mb-0.5 transition">
            <span className="w-5 text-center text-base">🏷️</span> Kategori
          </Link>
          <Link href="/admin/customers" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-white/60 hover:bg-white/10 hover:text-white mb-0.5 transition">
            <span className="w-5 text-center text-base">👤</span> Pelanggan
          </Link>

          <p className="text-[10px] font-bold text-white/30 tracking-[1.2px] uppercase px-2.5 mt-5 mb-2">Laporan</p>
          <Link href="/admin/analytics" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-white/60 hover:bg-white/10 hover:text-white mb-0.5 transition">
            <span className="w-5 text-center text-base">📈</span> Analisis
          </Link>
          <Link href="/admin/finance" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-white/60 hover:bg-white/10 hover:text-white mb-0.5 transition">
            <span className="w-5 text-center text-base">💰</span> Keuangan
          </Link>

          <p className="text-[10px] font-bold text-white/30 tracking-[1.2px] uppercase px-2.5 mt-5 mb-2">Sistem</p>
          <Link href="/admin/settings" className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-white/60 hover:bg-white/10 hover:text-white mb-0.5 transition">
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

      {/* MAIN CONTENT AREA */}
      <div className="ml-[220px] flex-1 flex flex-col min-h-screen">
        {/* TOPBAR */}
        <header className="bg-white px-7 py-4 flex items-center justify-between border-b border-cream-dark sticky top-0 z-40">
          <h1 className="text-2xl font-extrabold text-brown-dark">Dashboard</h1>
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-gray-500 mr-2">{new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <button className="w-10 h-10 rounded-full border-[1.5px] border-[#EDE0D4] text-gray-500 text-base flex items-center justify-center hover:bg-cream transition">🔔</button>
            <div className="w-10 h-10 rounded-full bg-pink text-white text-[13px] font-bold flex items-center justify-center cursor-pointer">AD</div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="p-7 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
