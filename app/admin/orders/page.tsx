import { prisma } from '@/lib/prisma';
import { updateOrderStatus } from './actions';

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string, status?: string }>
}) {
  const resolvedParams = await searchParams;
  const search = resolvedParams?.search || '';
  const status = resolvedParams?.status || '';

  let orders: any[] = [];
  let totalOrders = 0;
  let pendingOrders = 0;
  let processingOrders = 0;
  let completedOrders = 0;

  try {
    const whereClause: any = {};
    if (status) {
      whereClause.status = status;
    }
    if (search) {
      // Very basic search, assuming order_code or user name
      // Prisma requires a bit more setup for complex OR searches
      // but we'll try a simple approach
      // whereClause.order_code = { contains: search };
    }

    orders = await prisma.order.findMany({
      where: whereClause,
      include: {
        user: true,
        order_items: { include: { product: true } }
      },
      orderBy: { created_at: 'desc' }
    });

    const allOrders = await prisma.order.findMany();
    totalOrders = allOrders.length;
    pendingOrders = allOrders.filter(o => o.status === 'pending').length;
    processingOrders = allOrders.filter(o => o.status === 'processing').length;
    completedOrders = allOrders.filter(o => o.status === 'completed').length;

  } catch (error) {
    console.error("Database not ready yet or error:", error);
  }

  const getBadgeClass = (s: string) => {
    switch (s) {
      case 'pending': return 'bg-blue-100 text-blue-700';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusName = (s: string) => {
    switch (s) {
      case 'pending': return 'Menunggu';
      case 'processing': return 'Diproses';
      case 'completed': return 'Selesai';
      case 'cancelled': return 'Dibatalkan';
      default: return s;
    }
  };

  return (
    <>
      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(92,51,23,0.08)] transition-all">
          <div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-xl mb-3">📋</div>
          <p className="text-[28px] font-extrabold text-text-dark mb-0.5">{totalOrders}</p>
          <p className="text-xs text-gray-500 mt-1">Total Pesanan</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(92,51,23,0.08)] transition-all">
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center text-xl mb-3">⏳</div>
          <p className="text-[28px] font-extrabold text-text-dark mb-0.5">{pendingOrders}</p>
          <p className="text-xs text-gray-500 mt-1">Menunggu</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(92,51,23,0.08)] transition-all">
          <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl mb-3">🔄</div>
          <p className="text-[28px] font-extrabold text-text-dark mb-0.5">{processingOrders}</p>
          <p className="text-xs text-gray-500 mt-1">Diproses</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(92,51,23,0.08)] transition-all">
          <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center text-xl mb-3">✅</div>
          <p className="text-[28px] font-extrabold text-text-dark mb-0.5">{completedOrders}</p>
          <p className="text-xs text-gray-500 mt-1">Selesai</p>
        </div>
      </div>

      {/* TOOLBAR */}
      <form method="GET" action="/admin/orders" className="flex flex-col md:flex-row items-center gap-4 mb-5">
        <div className="relative max-w-[360px] flex-1 w-full">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm">🔍</span>
          <input 
            type="text" 
            name="search" 
            defaultValue={search} 
            placeholder="Cari kode pesanan / pelanggan..." 
            className="w-full bg-white border-[1.5px] border-[#F5E6CD] rounded-lg py-2.5 pl-10 pr-3.5 text-[13px] outline-none focus:border-pink transition"
          />
        </div>
        <select 
          name="status" 
          defaultValue={status} 
          // @ts-ignore
          onChange={(e) => e.target.form?.submit()}
          className="bg-white border-[1.5px] border-[#F5E6CD] rounded-lg py-2.5 px-3.5 text-[13px] text-text-dark outline-none focus:border-pink cursor-pointer min-w-[160px] w-full md:w-auto"
        >
          <option value="">Semua Status</option>
          <option value="pending">Menunggu</option>
          <option value="processing">Diproses</option>
          <option value="completed">Selesai</option>
          <option value="cancelled">Dibatalkan</option>
        </select>
        <button type="submit" className="hidden">Filter</button>
      </form>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-[#EDE0D4] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">#</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Kode Pesanan</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Pelanggan</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Produk</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Total</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Status</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Tanggal</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? orders.map((order, i) => (
                <tr key={order.id} className="hover:bg-[#FFFBF5] transition-colors group">
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] font-bold text-gray-500 align-middle group-last:border-none">{i + 1}</td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] font-bold text-text-dark align-middle group-last:border-none">
                    #{order.order_code || `SWO-${String(order.id).padStart(4, '0')}`}
                  </td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] align-middle group-last:border-none">
                    <div className="flex items-center gap-2">
                      <div className="w-[30px] h-[30px] rounded-full bg-pink text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                        {order.user?.name?.substring(0, 2).toUpperCase() || 'U'}
                      </div>
                      {order.user?.name || '-'}
                    </div>
                  </td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] align-middle group-last:border-none">
                    {order.order_items?.length > 0 ? (
                      <>
                        {order.order_items[0].product?.name || '-'}
                        {order.order_items.length > 1 && (
                          <span className="text-[11px] text-gray-500 block">+{order.order_items.length - 1} lainnya</span>
                        )}
                      </>
                    ) : '-'}
                  </td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] font-bold text-brown-dark align-middle group-last:border-none">Rp {order.total_price.toLocaleString('id-ID')}</td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] align-middle group-last:border-none">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${getBadgeClass(order.status)}`}>
                      {getStatusName(order.status)}
                    </span>
                  </td>
                  <td className="p-[14px_16px] text-[12px] border-b border-[#FBF3E8] text-gray-500 align-middle group-last:border-none">
                    {new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] align-middle group-last:border-none">
                    <div className="flex gap-1.5">
                      {order.status === 'pending' && (
                        <form action={updateOrderStatus}>
                          <input type="hidden" name="orderId" value={order.id} />
                          <input type="hidden" name="status" value="processing" />
                          <button type="submit" className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-blue-500 text-white hover:opacity-85 transition">Proses</button>
                        </form>
                      )}
                      {order.status === 'processing' && (
                        <form action={updateOrderStatus}>
                          <input type="hidden" name="orderId" value={order.id} />
                          <input type="hidden" name="status" value="completed" />
                          <button type="submit" className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-green-500 text-white hover:opacity-85 transition">Selesai</button>
                        </form>
                      )}
                      {(order.status !== 'cancelled' && order.status !== 'completed') && (
                        <form action={updateOrderStatus}>
                          <input type="hidden" name="orderId" value={order.id} />
                          <input type="hidden" name="status" value="cancelled" />
                          <button type="submit" className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-red-500 text-white hover:opacity-85 transition">Batal</button>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={8}>
                    <div className="text-center py-[60px] px-5 text-gray-500">
                      <div className="text-5xl mb-3">📭</div>
                      <h3 className="text-base font-bold text-text-dark mb-1">Belum Ada Pesanan</h3>
                      <p className="text-[13px]">Pesanan akan muncul di sini.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
