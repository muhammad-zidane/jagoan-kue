import AdminSidebar from './AdminSidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-cream font-sans text-text-dark">
      <AdminSidebar />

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
