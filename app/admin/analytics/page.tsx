import { prisma } from '@/lib/prisma';

export default async function AdminAnalyticsPage() {
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  const lastMonthDate = new Date(thisYear, thisMonth - 1, 1);

  const allPayments = await prisma.payment.findMany({ where: { status: 'paid' } });
  const revenueThisMonth = allPayments.filter(p => p.created_at.getMonth() === thisMonth && p.created_at.getFullYear() === thisYear).reduce((s, p) => s + Number(p.amount), 0);
  const revenueLastMonth = allPayments.filter(p => p.created_at.getMonth() === lastMonthDate.getMonth() && p.created_at.getFullYear() === lastMonthDate.getFullYear()).reduce((s, p) => s + Number(p.amount), 0);
  const growthPercent = revenueLastMonth > 0 ? Math.round((revenueThisMonth - revenueLastMonth) / revenueLastMonth * 1000) / 10 : 0;

  const ordersThisMonth = await prisma.order.count({ where: { created_at: { gte: new Date(thisYear, thisMonth, 1) } } });
  const avgOrderValue = ordersThisMonth > 0 ? Math.round(revenueThisMonth / ordersThisMonth) : 0;

  // Daily revenue (7 days)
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

  // Top products
  const topProducts = await prisma.product.findMany({
    include: { _count: { select: { order_items: true } }, category: true },
    orderBy: { order_items: { _count: 'desc' } },
    take: 5,
  });
  const maxSold = topProducts[0]?._count.order_items || 1;

  // Order status distribution
  const statusCounts = await prisma.order.groupBy({ by: ['status'], _count: true });
  const statusMap: Record<string, number> = {};
  statusCounts.forEach(s => { statusMap[s.status] = s._count; });
  const totalOrders = Object.values(statusMap).reduce((s, v) => s + v, 0) || 1;

  // Category stats
  const categories = await prisma.category.findMany({ include: { _count: { select: { products: true } } } });
  const maxProd = Math.max(...categories.map(c => c._count.products), 1);

  return (
    <>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-cream-dark hover:-translate-y-0.5 transition-transform">
          <div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-xl mb-3">💰</div>
          <p className="text-2xl font-extrabold">Rp {Math.round(revenueThisMonth / 1000)}rb</p>
          <p className="text-xs text-gray-500 mt-1">Pendapatan Bulan Ini</p>
          <p className={`text-xs font-semibold mt-1 ${growthPercent >= 0 ? 'text-green-600' : 'text-red-500'}`}>{growthPercent >= 0 ? '+' : ''}{growthPercent}% dari bulan lalu</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-cream-dark"><div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl mb-3">📦</div><p className="text-2xl font-extrabold">{ordersThisMonth}</p><p className="text-xs text-gray-500 mt-1">Pesanan Bulan Ini</p></div>
        <div className="bg-white rounded-2xl p-5 border border-cream-dark"><div className="w-11 h-11 rounded-xl bg-yellow-500/10 flex items-center justify-center text-xl mb-3">📊</div><p className="text-2xl font-extrabold">Rp {Math.round(avgOrderValue / 1000)}rb</p><p className="text-xs text-gray-500 mt-1">Rata-rata Per Pesanan</p></div>
        <div className="bg-white rounded-2xl p-5 border border-cream-dark"><div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center text-xl mb-3">📈</div><p className="text-2xl font-extrabold">Rp {Math.round(revenueLastMonth / 1000)}rb</p><p className="text-xs text-gray-500 mt-1">Pendapatan Bulan Lalu</p></div>
      </div>

      {/* Chart & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <div className="bg-white rounded-2xl border border-cream-dark p-6">
          <h3 className="text-sm font-bold text-brown-dark mb-5">📊 Pendapatan 7 Hari Terakhir</h3>
          <div className="flex items-end gap-2.5 h-40">
            {dailyRevenue.map((d, i) => {
              const pct = maxDaily > 0 ? (d.amount / maxDaily) * 100 : 0;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[9px] font-bold text-gray-400">{d.amount > 0 ? `Rp${Math.round(d.amount / 1000)}rb` : '-'}</span>
                  <div className={`w-full rounded-t-md ${pct > 70 ? 'bg-gradient-to-t from-pink to-[#D64A6C]' : pct > 30 ? 'bg-cream-dark' : 'bg-gray-100'}`} style={{ height: `${Math.max(pct, 5)}%` }}></div>
                  <span className="text-[10px] text-gray-500">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-cream-dark p-6">
          <h3 className="text-sm font-bold text-brown-dark mb-5">🏆 Produk Terlaris</h3>
          {topProducts.length === 0 ? <p className="text-center text-gray-500 py-5 text-sm">Belum ada data penjualan</p> : topProducts.map((p, i) => (
            <div key={p.id} className="flex items-center gap-3 py-3 border-b border-cream-dark/50 last:border-0">
              <span className={`text-sm font-extrabold w-6 text-center ${i === 0 ? 'text-yellow-500' : i === 1 ? 'text-gray-400' : i === 2 ? 'text-amber-600' : 'text-gray-300'}`}>{i + 1}</span>
              <div className="flex-1"><p className="text-sm font-semibold">{p.name}</p><p className="text-[11px] text-gray-500">{p.category?.name || '-'}</p></div>
              <div className="text-right"><span className="text-xs font-bold text-pink">{p._count.order_items} terjual</span><div className="w-20 h-1 bg-cream rounded mt-1"><div className="h-1 bg-pink rounded" style={{ width: `${(p._count.order_items / maxSold) * 100}%` }}></div></div></div>
            </div>
          ))}
        </div>
      </div>

      {/* Status & Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-cream-dark p-6">
          <h3 className="text-sm font-bold text-brown-dark mb-5">📋 Distribusi Status Pesanan</h3>
          <div className="flex flex-col sm:flex-row items-center gap-8 justify-center py-5">
            <div className="w-[140px] h-[140px] rounded-full relative" style={{ background: `conic-gradient(#3B82F6 0deg ${(statusMap.pending || 0) / totalOrders * 360}deg, #F59E0B ${(statusMap.pending || 0) / totalOrders * 360}deg ${((statusMap.pending || 0) + (statusMap.processing || 0)) / totalOrders * 360}deg, #22C55E ${((statusMap.pending || 0) + (statusMap.processing || 0)) / totalOrders * 360}deg ${((statusMap.pending || 0) + (statusMap.processing || 0) + (statusMap.completed || 0)) / totalOrders * 360}deg, #EF4444 ${((statusMap.pending || 0) + (statusMap.processing || 0) + (statusMap.completed || 0)) / totalOrders * 360}deg 360deg)` }}>
              <div className="absolute inset-[30px] bg-white rounded-full flex flex-col items-center justify-center"><span className="text-xl font-extrabold">{totalOrders}</span><span className="text-[10px] text-gray-500">pesanan</span></div>
            </div>
            <div className="space-y-2.5">
              {[{ label: 'Menunggu', color: '#3B82F6', val: statusMap.pending || 0 }, { label: 'Diproses', color: '#F59E0B', val: statusMap.processing || 0 }, { label: 'Selesai', color: '#22C55E', val: statusMap.completed || 0 }, { label: 'Dibatalkan', color: '#EF4444', val: statusMap.cancelled || 0 }].map(s => (
                <div key={s.label} className="flex items-center gap-2 text-xs"><div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }}></div><span className="text-gray-500">{s.label}</span><span className="font-bold ml-auto">{s.val}</span></div>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-cream-dark p-6">
          <h3 className="text-sm font-bold text-brown-dark mb-5">📂 Performa Kategori</h3>
          {categories.length === 0 ? <p className="text-center text-gray-500 py-5 text-sm">Belum ada kategori</p> : categories.map(cat => (
            <div key={cat.id} className="flex items-center justify-between py-3 border-b border-cream-dark/50 last:border-0">
              <span className="text-sm font-semibold">{cat.name}</span>
              <div className="flex-1 mx-4 max-w-[120px] h-1.5 bg-cream rounded"><div className="h-1.5 bg-pink rounded" style={{ width: `${(cat._count.products / maxProd) * 100}%` }}></div></div>
              <span className="text-xs text-gray-500">{cat._count.products} produk</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
