import { prisma } from '@/lib/prisma';

export default async function AdminCustomersPage() {
  const customers = await prisma.user.findMany({
    where: { role: 'user' },
    include: { orders: true },
    orderBy: { created_at: 'desc' },
  });

  const totalCustomers = customers.length;
  const now = new Date();
  const newCustomers = customers.filter(c => c.created_at.getMonth() === now.getMonth() && c.created_at.getFullYear() === now.getFullYear()).length;
  const totalOrders = customers.reduce((s, c) => s + c.orders.length, 0);

  const colors = ['#E8587A', '#3B82F6', '#22C55E', '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6'];

  return (
    <>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-cream-dark hover:-translate-y-0.5 transition-transform">
          <div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-xl mb-3">👤</div>
          <p className="text-3xl font-extrabold">{totalCustomers}</p>
          <p className="text-xs text-gray-500 mt-1">Total Pelanggan</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-cream-dark hover:-translate-y-0.5 transition-transform">
          <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center text-xl mb-3">🆕</div>
          <p className="text-3xl font-extrabold">{newCustomers}</p>
          <p className="text-xs text-gray-500 mt-1">Pelanggan Baru (Bulan Ini)</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-cream-dark hover:-translate-y-0.5 transition-transform">
          <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl mb-3">📦</div>
          <p className="text-3xl font-extrabold">{totalOrders}</p>
          <p className="text-xs text-gray-500 mt-1">Total Pesanan</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-cream-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-cream border-b border-cream-dark">
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Pelanggan</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Pesanan</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Total Belanja</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Bergabung</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-16 text-gray-500"><div className="text-5xl mb-3">👤</div><h3 className="font-bold text-brown-dark">Belum Ada Pelanggan</h3><p className="text-sm">Pelanggan akan muncul di sini.</p></td></tr>
              ) : customers.map((customer, i) => {
                const totalSpent = customer.orders.reduce((s, o) => s + Number(o.total_price), 0);
                return (
                  <tr key={customer.id} className="border-b border-cream-dark/50 hover:bg-cream/30">
                    <td className="px-4 py-3.5 text-sm font-semibold text-gray-500">{i + 1}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full text-white text-sm font-bold flex items-center justify-center shrink-0" style={{ backgroundColor: colors[i % colors.length] }}>{customer.name.substring(0, 2).toUpperCase()}</div>
                        <div><p className="text-sm font-semibold">{customer.name}</p><p className="text-[11px] text-gray-500">{customer.email}</p></div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5"><span className="bg-cream px-2.5 py-1 rounded-full text-xs font-semibold text-brown-dark">{customer.orders.length} pesanan</span></td>
                    <td className="px-4 py-3.5 text-sm font-bold text-brown-dark">Rp {totalSpent.toLocaleString('id-ID')}</td>
                    <td className="px-4 py-3.5 text-xs text-gray-500">{new Date(customer.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
