import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) return notFound();

  const order = await prisma.order.findUnique({
    where: { id: Number(id) },
    include: {
      order_items: { include: { product: true } },
      payments: true,
    },
  });

  if (!order || String(order.user_id) !== session.user.id) return notFound();

  const payment = order.payments[0];

  const statusMap: Record<string, { label: string; icon: string; cls: string }> = {
    pending: { label: 'Menunggu', icon: '⏳', cls: 'bg-yellow-100 text-yellow-700' },
    processing: { label: 'Diproses', icon: '🔄', cls: 'bg-blue-100 text-blue-700' },
    completed: { label: 'Selesai', icon: '✅', cls: 'bg-green-100 text-green-700' },
    cancelled: { label: 'Dibatalkan', icon: '❌', cls: 'bg-red-100 text-red-700' },
  };

  const status = statusMap[order.status] || { label: order.status, icon: '📋', cls: 'bg-gray-100 text-gray-700' };
  const subtotal = order.order_items.reduce((s, i) => s + Number(i.price) * i.quantity, 0);

  return (
    <div className="bg-cream min-h-screen">
      {/* Header */}
      <div style={{ backgroundColor: 'var(--brown-dark)' }} className="py-10 px-6 text-center">
        <h1 className="font-display text-3xl font-bold text-white mb-2">Detail Pesanan</h1>
        <p className="text-white/60 text-sm">#{order.order_code}</p>
      </div>

      <div className="max-w-3xl mx-auto px-6 -mt-6 pb-16">
        <Link href="/orders" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown-dark hover:text-pink transition mb-4">
          ← Kembali ke Riwayat
        </Link>

        {/* Payment Banner */}
        {order.status === 'pending' && payment && payment.status !== 'paid' && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-yellow-800 font-medium">⚠️ Pesananmu belum dibayar. Silakan lakukan pembayaran agar pesanan dapat diproses.</p>
            <Link href={`/orders/${order.id}/payment`} className="bg-pink text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-[#E06488] transition shrink-0">
              Bayar Sekarang
            </Link>
          </div>
        )}

        {/* Informasi Pesanan */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-100">
            <h3 className="font-bold text-brown-dark flex items-center gap-2">📝 Informasi Pesanan</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${status.cls}`}>{status.icon} {status.label}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><p className="text-[11px] text-gray-500 mb-1">Tanggal Pemesanan</p><p className="text-sm font-semibold">{new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} WIB</p></div>
            <div><p className="text-[11px] text-gray-500 mb-1">Kode Pesanan</p><p className="text-sm font-semibold">{order.order_code}</p></div>
            <div className="sm:col-span-2"><p className="text-[11px] text-gray-500 mb-1">Alamat Pengiriman</p><p className="text-sm font-semibold leading-relaxed">{order.shipping_address}</p></div>
            {order.notes && <div className="sm:col-span-2"><p className="text-[11px] text-gray-500 mb-1">Catatan Tambahan</p><p className="text-sm font-semibold">{order.notes}</p></div>}
          </div>
        </div>

        {/* Informasi Pembayaran */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <h3 className="font-bold text-brown-dark flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">💳 Informasi Pembayaran</h3>
          <div className="grid grid-cols-2 gap-4">
            <div><p className="text-[11px] text-gray-500 mb-1">Metode Pembayaran</p><p className="text-sm font-semibold uppercase">{payment?.payment_method || '-'}</p></div>
            <div><p className="text-[11px] text-gray-500 mb-1">Status Pembayaran</p><p className={`text-sm font-semibold ${payment?.status === 'paid' ? 'text-green-600' : ''}`}>{payment?.status === 'paid' ? 'Lunas' : 'Belum Lunas'}</p></div>
          </div>
        </div>

        {/* Produk yang Dipesan */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="font-bold text-brown-dark flex items-center gap-2 mb-5 pb-4 border-b border-gray-100">🛍 Produk yang Dipesan</h3>
          <div className="space-y-4">
            {order.order_items.map(item => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-cream border border-gray-100 overflow-hidden flex-shrink-0 flex items-center justify-center">
                  {item.product.image ? <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" /> : <span className="text-2xl">🧁</span>}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-brown-dark">{item.product.name}</p>
                  <p className="text-xs text-gray-500">{item.quantity} x Rp {Number(item.price).toLocaleString('id-ID')}</p>
                </div>
                <p className="text-sm font-bold text-pink">Rp {(Number(item.price) * item.quantity).toLocaleString('id-ID')}</p>
              </div>
            ))}
          </div>
          {/* Summary */}
          <div className="mt-5 p-4 bg-cream rounded-xl border border-gray-100">
            <div className="flex justify-between text-sm text-gray-500 mb-2"><span>Subtotal Produk</span><span>Rp {subtotal.toLocaleString('id-ID')}</span></div>
            <div className="flex justify-between text-base font-extrabold text-brown-dark pt-2 border-t border-dashed border-gray-300 mt-2"><span>Total Belanja</span><span>Rp {Number(order.total_price).toLocaleString('id-ID')}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
