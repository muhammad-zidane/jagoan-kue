import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function AdminDashboardPage() {
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  const lastMonthDate = new Date(thisYear, thisMonth - 1, 1);
  
  // 1. Stats Data
  const ordersThisMonth = await prisma.order.count({ where: { created_at: { gte: new Date(thisYear, thisMonth, 1) } } });
  const ordersLastMonth = await prisma.order.count({ where: { created_at: { gte: lastMonthDate, lt: new Date(thisYear, thisMonth, 1) } } });
  const orderGrowth = ordersLastMonth > 0 ? Math.round(((ordersThisMonth - ordersLastMonth) / ordersLastMonth) * 100) : 0;

  const allPaymentsThisMonth = await prisma.payment.findMany({
    where: { status: 'paid', created_at: { gte: new Date(thisYear, thisMonth, 1) } }
  });
  const revenueThisMonth = allPaymentsThisMonth.reduce((acc, curr) => acc + Number(curr.amount), 0);
  
  const allPaymentsLastMonth = await prisma.payment.findMany({
    where: { status: 'paid', created_at: { gte: lastMonthDate, lt: new Date(thisYear, thisMonth, 1) } }
  });
  const revenueLastMonth = allPaymentsLastMonth.reduce((acc, curr) => acc + Number(curr.amount), 0);
  const revenueGrowth = revenueLastMonth > 0 ? Math.round(((revenueThisMonth - revenueLastMonth) / revenueLastMonth) * 100) : 0;

  const customersThisMonth = await prisma.user.count({ where: { role: 'customer', created_at: { gte: new Date(thisYear, thisMonth, 1) } } });
  const customersLastMonth = await prisma.user.count({ where: { role: 'customer', created_at: { gte: lastMonthDate, lt: new Date(thisYear, thisMonth, 1) } } });
  const customerGrowth = customersLastMonth > 0 ? Math.round(((customersThisMonth - customersLastMonth) / customersLastMonth) * 100) : 0;

  const pendingOrdersCount = await prisma.order.count({ where: { status: 'pending' } });

  // 2. Recent Orders
  const recentOrders = await prisma.order.findMany({
    take: 5,
    orderBy: { created_at: 'desc' },
    include: {
      user: true,
      order_items: {
        include: { product: true }
      }
    }
  });

  const getStatusBadgeClass = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-blue-100 text-blue-700';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-emerald-100 text-emerald-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch(status) {
      case 'pending': return 'Menunggu';
      case 'processing': return 'Diproses';
      case 'completed': return 'Selesai';
      case 'cancelled': return 'Dibatalkan';
      default: return 'Lainnya';
    }
  };

  // 3. Daily Revenue (7 days)
  const allPayments = await prisma.payment.findMany({ where: { status: 'paid' } });
  const dailyRevenue: { day: string; amount: number }[] = [];
  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const dayEnd = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    const amount = allPayments.filter(p => p.created_at >= dayStart && p.created_at < dayEnd).reduce((s, p) => s + Number(p.amount), 0);
    dailyRevenue.push({ day: dayNames[d.getDay()], amount });
  }
  const maxDaily = Math.max(...dailyRevenue.map(d => d.amount), 1);
  const revenueThisWeek = dailyRevenue.reduce((acc, curr) => acc + curr.amount, 0);

  // 4. Top Products
  const topProducts = await prisma.product.findMany({
    include: { _count: { select: { order_items: true } }, category: true },
    orderBy: { order_items: { _count: 'desc' } },
    take: 3,
  });
  const maxSold = topProducts[0]?._count.order_items || 1;

  // 5. Recent Activities (Mocked based on recent orders for dynamic feel)
  const recentActivities = recentOrders.map(order => {
    let message = '';
    let timeLabel = '';
    let colorClass = '';
    const minsAgo = Math.floor((now.getTime() - new Date(order.created_at).getTime()) / 60000);
    
    if (minsAgo < 60) timeLabel = `${minsAgo} menit yang lalu`;
    else if (minsAgo < 1440) timeLabel = `${Math.floor(minsAgo/60)} jam yang lalu`;
    else timeLabel = `${Math.floor(minsAgo/1440)} hari yang lalu`;

    if (order.status === 'pending') {
      message = `Pesanan baru <strong>${order.order_code}</strong> masuk dari ${order.user.name}.`;
      colorClass = 'bg-pink';
    } else if (order.status === 'processing') {
      message = `Pesanan <strong>${order.order_code}</strong> sedang diproses.`;
      colorClass = 'bg-blue-500';
    } else if (order.status === 'completed') {
      message = `Pesanan <strong>${order.order_code}</strong> telah selesai.`;
      colorClass = 'bg-green-500';
    } else {
      message = `Pesanan <strong>${order.order_code}</strong> dibatalkan.`;
      colorClass = 'bg-red-500';
    }

    return { message, timeLabel, colorClass };
  });

  return (
    <>
      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4]">
          <div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-xl mb-3">📋</div>
          <p className="text-[26px] font-extrabold text-text-dark mb-0.5">{ordersThisMonth}</p>
          <p className="text-xs text-gray-500 mb-1.5">Total Pesanan Bulan Ini</p>
          <p className={`text-xs font-semibold ${orderGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {orderGrowth >= 0 ? '+' : ''}{orderGrowth}% dari bulan lalu
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4]">
          <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center text-xl mb-3">💰</div>
          <p className="text-[26px] font-extrabold text-teal-600 mb-0.5">Rp {Math.round(revenueThisMonth / 1000)}k</p>
          <p className="text-xs text-gray-500 mb-1.5">Pendapatan Bulan Ini</p>
          <p className={`text-xs font-semibold ${revenueGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth}% dari bulan lalu
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4]">
          <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-xl mb-3">👤</div>
          <p className="text-[26px] font-extrabold text-text-dark mb-0.5">{customersThisMonth}</p>
          <p className="text-xs text-gray-500 mb-1.5">Pelanggan Baru</p>
          <p className={`text-xs font-semibold ${customerGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {customerGrowth >= 0 ? '+' : ''}{customerGrowth}% dari bulan lalu
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4]">
          <div className="w-11 h-11 rounded-xl bg-cream flex items-center justify-center text-xl mb-3">🏠</div>
          <p className="text-[26px] font-extrabold text-text-dark mb-0.5">{pendingOrdersCount}</p>
          <p className="text-xs text-gray-500 mb-1.5">Pesanan Perlu Diproses</p>
          {pendingOrdersCount > 0 ? (
            <p className="text-xs font-semibold text-pink">Segera proses!</p>
          ) : (
            <p className="text-xs font-semibold text-gray-400">Semua pesanan tertangani</p>
          )}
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
                {recentOrders.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-6 text-sm text-gray-500">Belum ada pesanan terbaru</td></tr>
                ) : recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-[#FAFAF8] group">
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] font-bold text-text-dark group-last:border-none">{o.order_code}</td>
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] group-last:border-none">
                      <div className="flex items-center gap-2">
                        <div className="w-[26px] h-[26px] rounded-full text-white text-[10px] font-bold flex items-center justify-center shrink-0 bg-blue-500">
                          {o.user.name.substring(0, 2).toUpperCase()}
                        </div>
                        {o.user.name}
                      </div>
                    </td>
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] group-last:border-none">
                      {o.order_items[0]?.product?.name || '-'} {o.order_items.length > 1 ? `(+${o.order_items.length - 1})` : ''}
                    </td>
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] font-semibold group-last:border-none">Rp {Number(o.total_price).toLocaleString('id-ID')}</td>
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] group-last:border-none">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getStatusBadgeClass(o.status)}`}>{getStatusLabel(o.status)}</span>
                    </td>
                    <td className="p-[12px_16px] text-[13px] border-b border-[#F9F4EE] group-last:border-none">
                      <div className="flex gap-1.5">
                        <Link href={`/admin/orders/${o.id}`} className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-gray-100 text-text-dark hover:opacity-80 transition">Detail</Link>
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
            {recentActivities.length === 0 ? (
              <p className="text-xs text-gray-500 py-2">Belum ada aktivitas</p>
            ) : recentActivities.map((act, i) => (
              <div key={i} className="flex items-start gap-2.5 py-2 border-b border-[#F9F4EE] last:border-none">
                <div className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1 ${act.colorClass}`}></div>
                <div>
                  <p className="text-xs text-text-dark leading-relaxed" dangerouslySetInnerHTML={{ __html: act.message }}></p>
                  <span className="text-[11px] text-gray-500 mt-0.5 block">{act.timeLabel}</span>
                </div>
              </div>
            ))}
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
            <span className="text-xs text-pink font-semibold">Rp {Math.round(revenueThisWeek / 1000)}k minggu ini</span>
          </div>
          <div className="flex items-end gap-2 h-20 mb-2.5">
            {dailyRevenue.map((d, i) => {
              const pct = maxDaily > 0 ? (d.amount / maxDaily) * 100 : 0;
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
          {topProducts.length === 0 ? (
            <p className="text-center text-xs text-gray-500 py-4">Belum ada data penjualan</p>
          ) : topProducts.map((p, i) => (
            <div key={p.id} className="flex items-center gap-3 py-2.5 border-b border-[#F9F4EE] last:border-none">
              <span className="text-[13px] font-bold text-gray-500 w-4 shrink-0">{i + 1}</span>
              <div className="flex-1">
                <p className="text-[13px] font-semibold text-text-dark">{p.name}</p>
                <p className="text-[11px] text-gray-500">{p.category?.name || '-'}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-text-dark">{p._count.order_items} terjual</p>
                <div className="mt-1 h-[3px] bg-[#EDE0D4] rounded-sm w-[60px] inline-block">
                  <div className="h-[3px] bg-pink rounded-sm" style={{ width: `${(p._count.order_items / maxSold) * 100}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
