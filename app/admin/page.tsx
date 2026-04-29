import Image from 'next/image';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const dummyOrders = [
    { code: '#SWO-0128', name: 'Rina A.', color: '#F0507A', produk: 'Kue Coklat Premium', total: 'Rp 300.000', status: 'baru', label: 'Baru' },
    { code: '#SWO-0127', name: 'Budi H.', color: '#22C55E', produk: 'Red Velvet Spesial', total: 'Rp 380.000', status: 'diproses', label: 'Diproses' },
    { code: '#SWO-0126', name: 'Siti N.', color: '#3B82F6', produk: 'Vanilla Cupcake Box x2', total: 'Rp 360.000', status: 'dikirim', label: 'Dikirim' },
    { code: '#SWO-0125', name: 'Feno A.', color: '#F59E0B', produk: 'Kue Pernikahan 3 Tier', total: 'Rp 1.250.000', status: 'selesai', label: 'Selesai' },
    { code: '#SWO-0124', name: 'Rafael T.', color: '#8B5CF6', produk: 'Kue Ulang Tahun Karakter', total: 'Rp 420.000', status: 'dibatalkan', label: 'Dibatalkan' },
  ];

  const getStatusBadgeClass = (status: string) => {
    switch(status) {
      case 'baru': return 'bg-blue-100 text-blue-700';
      case 'diproses': return 'bg-yellow-100 text-yellow-800';
      case 'dikirim': return 'bg-green-100 text-green-800';
      case 'selesai': return 'bg-emerald-100 text-emerald-800';
      case 'dibatalkan': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const dailyRevenue = [
    { day: 'Sen', amount: 450000 },
    { day: 'Sel', amount: 620000 },
    { day: 'Rab', amount: 380000 },
    { day: 'Kam', amount: 850000 },
    { day: 'Jum', amount: 590000 },
    { day: 'Sab', amount: 1200000 },
    { day: 'Min', amount: 950000 },
  ];
  const maxDaily = Math.max(...dailyRevenue.map(d => d.amount));

  return (
    <>
      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4]">
          <div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-xl mb-3">📋</div>
          <p className="text-[26px] font-extrabold text-text-dark mb-0.5">128</p>
          <p className="text-xs text-gray-500 mb-1.5">Total Pesanan Bulan Ini</p>
          <p className="text-xs font-semibold text-green-500">+12% dari bulan lalu</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4]">
          <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center text-xl mb-3">⏰</div>
          <p className="text-[26px] font-extrabold text-teal-600 mb-0.5">Rp 20,5jt</p>
          <p className="text-xs text-gray-500 mb-1.5">Pendapatan Bulan Ini</p>
          <p className="text-xs font-semibold text-green-500">+8% dari bulan lalu</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4]">
          <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-xl mb-3">👤</div>
          <p className="text-[26px] font-extrabold text-text-dark mb-0.5">54</p>
          <p className="text-xs text-gray-500 mb-1.5">Pelanggan Baru</p>
          <p className="text-xs font-semibold text-green-500">+5% dari bulan lalu</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4]">
          <div className="w-11 h-11 rounded-xl bg-cream flex items-center justify-center text-xl mb-3">🏠</div>
          <p className="text-[26px] font-extrabold text-text-dark mb-0.5">3</p>
          <p className="text-xs text-gray-500 mb-1.5">Pesanan Perlu Diproses</p>
          <p className="text-xs font-semibold text-pink">Segera proses!</p>
        </div>
      </div>

      {/* MIDDLE */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-5 mb-6">
        
        {/* TABEL PESANAN */}
        <div className="bg-white rounded-2xl border border-[#EDE0D4] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-[18px_20px] border-b border-[#F0E8E0]">
            <h3 className="text-sm font-bold text-text-dark">Pesanan Terbaru</h3>
            <Link href="/admin/orders" className="text-[13px] text-pink font-semibold">Lihat Semua &rarr;</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr>
                  <th className="p-[10px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-[#FAFAF8] border-b border-[#F0E8E0]">No. Pesanan</th>
                  <th className="p-[10px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-[#FAFAF8] border-b border-[#F0E8E0]">Pelanggan</th>
                  <th className="p-[10px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-[#FAFAF8] border-b border-[#F0E8E0]">Produk</th>
                  <th className="p-[10px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-[#FAFAF8] border-b border-[#F0E8E0]">Total</th>
                  <th className="p-[10px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-[#FAFAF8] border-b border-[#F0E8E0]">Status</th>
                  <th className="p-[10px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-[#FAFAF8] border-b border-[#F0E8E0]">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {dummyOrders.map((o, i) => (
                  <tr key={i} className="hover:bg-[#FAFAF8] group">
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] font-bold text-text-dark group-last:border-none">{o.code}</td>
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] group-last:border-none">
                      <div className="flex items-center gap-2">
                        <div className="w-[26px] h-[26px] rounded-full text-white text-[10px] font-bold flex items-center justify-center shrink-0" style={{backgroundColor: o.color}}>
                          {o.name.substring(0, 2).toUpperCase()}
                        </div>
                        {o.name}
                      </div>
                    </td>
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] group-last:border-none">{o.produk}</td>
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] font-semibold group-last:border-none">{o.total}</td>
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] group-last:border-none">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getStatusBadgeClass(o.status)}`}>{o.label}</span>
                    </td>
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] group-last:border-none">
                      <div className="flex gap-1.5">
                        {o.status === 'baru' && <button className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-pink text-white hover:opacity-80 transition">Proses</button>}
                        {o.status === 'diproses' && <button className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-teal-600 text-white hover:opacity-80 transition">Kirim</button>}
                        {o.status === 'dikirim' && <button className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-green-500 text-white hover:opacity-80 transition">Selesai</button>}
                        <button className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-gray-100 text-text-dark hover:opacity-80 transition">Detail</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* KANAN */}
        <div className="flex flex-col gap-5">
          {/* AKTIVITAS */}
          <div className="bg-white rounded-2xl border border-[#EDE0D4] p-[18px_20px]">
            <h3 className="text-sm font-bold text-text-dark mb-3.5">Aktivitas Terkini</h3>
            <div className="flex items-start gap-2.5 py-2 border-b border-[#F9F4EE] last:border-none">
              <div className="w-2.5 h-2.5 rounded-full bg-pink shrink-0 mt-1"></div>
              <div>
                <p className="text-xs text-text-dark leading-relaxed">Pesanan baru <strong>#SWO-0128</strong> masuk dari Rina A.</p>
                <span className="text-[11px] text-gray-500 mt-0.5 block">10 menit yang lalu</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5 py-2 border-b border-[#F9F4EE] last:border-none">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0 mt-1"></div>
              <div>
                <p className="text-xs text-text-dark leading-relaxed">Pesanan <strong>#SWO-0127</strong> sedang diproses</p>
                <span className="text-[11px] text-gray-500 mt-0.5 block">1 jam yang lalu</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5 py-2 border-b border-[#F9F4EE] last:border-none">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0 mt-1"></div>
              <div>
                <p className="text-xs text-text-dark leading-relaxed">Pesanan <strong>#SWO-0125</strong> telah selesai</p>
                <span className="text-[11px] text-gray-500 mt-0.5 block">2 jam yang lalu</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5 py-2 border-b border-[#F9F4EE] last:border-none">
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 shrink-0 mt-1"></div>
              <div>
                <p className="text-xs text-text-dark leading-relaxed">Stok <strong>Red Velvet Spesial</strong> tersisa 5 porsi</p>
                <span className="text-[11px] text-gray-500 mt-0.5 block text-pink">Perlu restok</span>
              </div>
            </div>
          </div>

          {/* AKSI CEPAT */}
          <div className="bg-white rounded-2xl border border-[#EDE0D4] p-[18px_20px]">
            <h3 className="text-sm font-bold text-text-dark mb-3.5">Aksi Cepat</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <Link href="/admin/products/create" className="bg-cream rounded-xl p-3 flex items-start gap-2.5 hover:bg-cream-dark transition group">
                <span className="text-lg shrink-0 group-hover:scale-110 transition-transform">➕</span>
                <div>
                  <p className="text-xs font-bold text-text-dark">Tambah Produk</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Daftarkan kue baru</p>
                </div>
              </Link>
              <Link href="/admin/analytics" className="bg-cream rounded-xl p-3 flex items-start gap-2.5 hover:bg-cream-dark transition group">
                <span className="text-lg shrink-0 group-hover:scale-110 transition-transform">📊</span>
                <div>
                  <p className="text-xs font-bold text-text-dark">Lihat Laporan</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Analisis penjualan</p>
                </div>
              </Link>
              <Link href="/admin/orders" className="bg-cream rounded-xl p-3 flex items-start gap-2.5 hover:bg-cream-dark transition group">
                <span className="text-lg shrink-0 group-hover:scale-110 transition-transform">📋</span>
                <div>
                  <p className="text-xs font-bold text-text-dark">Kelola Pesanan</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Lihat semua pesanan</p>
                </div>
              </Link>
              <Link href="/admin/customers" className="bg-cream rounded-xl p-3 flex items-start gap-2.5 hover:bg-cream-dark transition group">
                <span className="text-lg shrink-0 group-hover:scale-110 transition-transform">👥</span>
                <div>
                  <p className="text-xs font-bold text-text-dark">Data Pelanggan</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Lihat Semua User</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* GRAFIK */}
        <div className="bg-white rounded-2xl border border-[#EDE0D4] p-5">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[13px] font-bold text-text-dark">Pendapatan 7 Hari Terakhir</h3>
            <span className="text-xs text-pink font-semibold">Rp 5.040rb minggu ini</span>
          </div>
          <div className="flex items-end gap-2 h-20 mb-2.5">
            {dailyRevenue.map((d, i) => {
              const pct = (d.amount / maxDaily) * 100;
              const barClass = pct > 70 ? 'bg-pink' : (pct > 30 ? 'bg-[#F5EDD8]' : 'bg-[#EDE0D4]');
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div className={`w-full rounded-t-sm transition-all duration-300 min-h-[4px] ${barClass}`} style={{height: `${Math.max(pct, 5)}%`}}></div>
                  <span className="text-[10px] text-gray-500">{d.day}</span>
                </div>
              );
            })}
          </div>
          <div className="flex gap-4 mt-2">
            <div className="flex items-center gap-1.5 text-[11px] text-gray-500"><div className="w-2 h-2 rounded-full bg-pink"></div> Tertinggi</div>
            <div className="flex items-center gap-1.5 text-[11px] text-gray-500"><div className="w-2 h-2 rounded-full bg-[#F5EDD8] border border-[#D1C0B8]"></div> Normal</div>
            <div className="flex items-center gap-1.5 text-[11px] text-gray-500"><div className="w-2 h-2 rounded-full bg-[#EDE0D4]"></div> Rendah</div>
          </div>
        </div>

        {/* TOP PRODUK */}
        <div className="bg-white rounded-2xl border border-[#EDE0D4] p-5">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[13px] font-bold text-text-dark">Produk Terlaris</h3>
            <span className="text-xs text-gray-500">Semua Waktu</span>
          </div>
          <div className="flex items-center gap-3 py-2.5 border-b border-[#F9F4EE] last:border-none">
            <span className="text-[13px] font-bold text-gray-500 w-4 shrink-0">1</span>
            <img src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=80&q=60" className="w-9 h-9 rounded-lg object-cover shrink-0" alt="Kue Coklat Premium" />
            <div className="flex-1">
              <p className="text-[13px] font-semibold text-text-dark">Kue Coklat Premium</p>
              <p className="text-[11px] text-gray-500">Kue Ulang Tahun</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-text-dark">156 terjual</p>
              <div className="mt-1 h-[3px] bg-[#EDE0D4] rounded-sm w-[60px] inline-block">
                <div className="h-[3px] bg-pink rounded-sm w-[100%]"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 py-2.5 border-b border-[#F9F4EE] last:border-none">
            <span className="text-[13px] font-bold text-gray-500 w-4 shrink-0">2</span>
            <img src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=80&q=60" className="w-9 h-9 rounded-lg object-cover shrink-0" alt="Red Velvet Spesial" />
            <div className="flex-1">
              <p className="text-[13px] font-semibold text-text-dark">Red Velvet Spesial</p>
              <p className="text-[11px] text-gray-500">Kue Ulang Tahun</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-text-dark">124 terjual</p>
              <div className="mt-1 h-[3px] bg-[#EDE0D4] rounded-sm w-[60px] inline-block">
                <div className="h-[3px] bg-pink rounded-sm w-[80%]"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 py-2.5 border-b border-[#F9F4EE] last:border-none">
            <span className="text-[13px] font-bold text-gray-500 w-4 shrink-0">3</span>
            <img src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=80&q=60" className="w-9 h-9 rounded-lg object-cover shrink-0" alt="Vanilla Cupcake" />
            <div className="flex-1">
              <p className="text-[13px] font-semibold text-text-dark">Vanilla Cupcake Box</p>
              <p className="text-[11px] text-gray-500">Cupcake</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-text-dark">98 terjual</p>
              <div className="mt-1 h-[3px] bg-[#EDE0D4] rounded-sm w-[60px] inline-block">
                <div className="h-[3px] bg-pink rounded-sm w-[60%]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
