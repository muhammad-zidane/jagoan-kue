import { prisma } from '@/lib/prisma';

export default async function AdminFinancePage() {
  const payments = await prisma.payment.findMany({
    include: { order: { include: { user: true } } },
    orderBy: { created_at: 'desc' },
  });

  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((s, p) => s + Number(p.amount), 0);
  const pendingPayments = payments.filter(p => p.status === 'unpaid').reduce((s, p) => s + Number(p.amount), 0);
  const paidCount = payments.filter(p => p.status === 'paid').length;
  const pendingCount = payments.filter(p => p.status === 'unpaid').length;

  return (
    <>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-cream-dark"><div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center text-xl mb-3">💰</div><p className="text-2xl font-extrabold">Rp {totalRevenue.toLocaleString('id-ID')}</p><p className="text-xs text-gray-500 mt-1">Total Pendapatan</p></div>
        <div className="bg-white rounded-2xl p-5 border border-cream-dark"><div className="w-11 h-11 rounded-xl bg-yellow-500/10 flex items-center justify-center text-xl mb-3">⏳</div><p className="text-2xl font-extrabold">Rp {pendingPayments.toLocaleString('id-ID')}</p><p className="text-xs text-gray-500 mt-1">Menunggu Pembayaran</p></div>
        <div className="bg-white rounded-2xl p-5 border border-cream-dark"><div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-xl mb-3">✅</div><p className="text-2xl font-extrabold">{paidCount}</p><p className="text-xs text-gray-500 mt-1">Pembayaran Lunas</p></div>
        <div className="bg-white rounded-2xl p-5 border border-cream-dark"><div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl mb-3">⏰</div><p className="text-2xl font-extrabold">{pendingCount}</p><p className="text-xs text-gray-500 mt-1">Belum Dibayar</p></div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-cream-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-cream border-b border-cream-dark">
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Kode Pesanan</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Pelanggan</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Metode</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Jumlah</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-16 text-gray-500"><div className="text-5xl mb-3">💳</div><h3 className="font-bold text-brown-dark">Belum Ada Transaksi</h3><p className="text-sm">Transaksi pembayaran akan muncul di sini.</p></td></tr>
              ) : payments.map((payment, i) => (
                <tr key={payment.id} className="border-b border-cream-dark/50 hover:bg-cream/30">
                  <td className="px-4 py-3.5 text-sm font-semibold text-gray-500">{i + 1}</td>
                  <td className="px-4 py-3.5 text-sm font-bold">#{payment.order?.order_code || '-'}</td>
                  <td className="px-4 py-3.5 text-sm">{payment.order?.user?.name || '-'}</td>
                  <td className="px-4 py-3.5"><span className="bg-cream px-2.5 py-1 rounded-lg text-[11px] font-semibold text-brown-dark uppercase">{payment.payment_method || '-'}</span></td>
                  <td className="px-4 py-3.5 text-sm font-bold text-brown-dark">Rp {Number(payment.amount).toLocaleString('id-ID')}</td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${payment.status === 'paid' ? 'bg-green-100 text-green-700' : payment.status === 'unpaid' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                      {payment.status === 'paid' ? 'Lunas' : payment.status === 'unpaid' ? 'Menunggu' : 'Gagal'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-500">{new Date(payment.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
