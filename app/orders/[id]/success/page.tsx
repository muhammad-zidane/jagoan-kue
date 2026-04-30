import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function OrderSuccessPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) return notFound();

  const order = await prisma.order.findUnique({
    where: { id: Number(id) },
    include: { order_items: { include: { product: true } }, payments: true },
  });

  if (!order || String(order.user_id) !== session.user.id) return notFound();

  const payment = order.payments[0];

  return (
    <div className="bg-cream min-h-screen py-10 px-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/orders" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown-dark hover:text-pink transition mb-4">
          ← Kembali
        </Link>

        {/* Success Header */}
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center mb-6">
          <div className="w-[72px] h-[72px] rounded-full border-[3px] border-teal-500 flex items-center justify-center mx-auto mb-5 text-3xl text-teal-500 animate-bounce">✓</div>
          <h1 className="font-display text-3xl font-bold text-brown-dark mb-3">Pesanan Berhasil Ditempatkan!</h1>
          <p className="text-sm text-gray-500 leading-relaxed max-w-md mx-auto mb-6">
            Terima kasih! Pesananmu sedang kami proses. Kamu akan mendapatkan notifikasi WhatsApp ketika pesanan mulai dipersiapkan.
          </p>
          <div className="inline-block border border-gray-200 rounded-xl px-8 py-3.5 text-sm">
            No. Pesanan: <span className="text-pink font-bold">{order.order_code}</span>
          </div>
        </div>

        {/* Detail Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Detail Pesanan */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <p className="text-sm font-bold text-pink mb-4">Detail Pesanan</p>
            {order.order_items.map(item => (
              <div key={item.id} className="flex items-center gap-3 p-3 bg-cream rounded-xl mb-4">
                <div className="w-[52px] h-[52px] rounded-lg overflow-hidden flex-shrink-0 bg-white">
                  {item.product.image ? <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-2xl">🧁</div>}
                </div>
                <div className="flex-1"><p className="text-sm font-bold">{item.product.name}</p><p className="text-xs text-gray-500">{item.quantity}x</p></div>
                <span className="text-sm font-semibold">Rp {(Number(item.price) * item.quantity).toLocaleString('id-ID')}</span>
              </div>
            ))}
            {order.notes && <p className="text-xs text-pink mb-4">{order.notes}</p>}
            <div className="text-sm text-gray-500 space-y-2 mb-3">
              <div className="flex justify-between"><span>Subtotal</span><span>Rp {Number(order.total_price).toLocaleString('id-ID')}</span></div>
            </div>
            <div className="flex justify-between items-center p-3 bg-cream rounded-xl">
              <span className="text-sm font-semibold">Total Transfer</span>
              <span className="text-lg font-extrabold">Rp {Number(order.total_price).toLocaleString('id-ID')}</span>
            </div>
          </div>

          {/* Info Pengiriman & Status */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <p className="text-sm font-bold text-pink mb-4">INFO PENGIRIMAN</p>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-50"><span className="text-gray-500">Penerima</span><span className="font-semibold">{session.user.name || '-'}</span></div>
                <div className="flex justify-between py-2 border-b border-gray-50"><span className="text-gray-500">Alamat</span><span className="font-semibold text-right max-w-[60%]">{order.shipping_address}</span></div>
                <div className="flex justify-between py-2 border-b border-gray-50"><span className="text-gray-500">Pembayaran</span><span className="font-semibold capitalize">{payment?.payment_method || 'Transfer'}</span></div>
                <div className="flex justify-between py-2"><span className="text-gray-500">Status bayar</span><span className={`font-semibold ${payment?.status === 'paid' ? 'text-green-600' : 'text-pink'}`}>{payment?.status === 'paid' ? 'Lunas' : 'Belum Lunas'}</span></div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <p className="text-sm font-bold text-pink mb-4">STATUS PESANAN</p>
              <div className="space-y-4">
                <div className="flex items-start gap-3"><div className="w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center text-white text-[10px] mt-0.5">✓</div><div><p className="text-sm font-semibold">Pesanan Diterima Toko</p><p className="text-xs text-gray-500">{new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p></div></div>
                <div className="flex items-start gap-3"><div className="w-5 h-5 rounded-full bg-pink flex items-center justify-center text-white text-[8px] mt-0.5">●</div><div><p className="text-sm font-semibold">Sedang dipersiapkan</p><p className="text-xs text-gray-500">Kue sedang dibuat oleh tim kami</p></div></div>
                <div className="flex items-start gap-3"><div className="w-5 h-5 rounded-full border-2 border-gray-200 mt-0.5"></div><div><p className="text-sm text-gray-400">Dalam pengiriman</p></div></div>
                <div className="flex items-start gap-3"><div className="w-5 h-5 rounded-full border-2 border-gray-200 mt-0.5"></div><div><p className="text-sm text-gray-400">Pesanan diterima</p></div></div>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Banner */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col sm:flex-row items-center gap-4 mb-6">
          <div className="w-11 h-11 rounded-full bg-green-500 flex items-center justify-center text-2xl shrink-0">💬</div>
          <p className="text-sm text-gray-500 flex-1 text-center sm:text-left">Ada pertanyaan tentang pesananmu? Tim kami siap membantu via WhatsApp setiap hari pukul 08.00–20.00 WIB.</p>
          <a href="https://wa.me/6282283203385" target="_blank" className="bg-brown-dark text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:opacity-85 transition shrink-0">Chat WhatsApp</a>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link href="/orders" className="bg-pink text-white py-3.5 rounded-xl text-sm font-semibold text-center hover:opacity-85 transition">Lihat Riwayat Pesanan</Link>
          <button onClick={() => {}} className="bg-white text-brown-dark border border-gray-200 py-3.5 rounded-xl text-sm font-semibold hover:bg-cream transition">Unduh Bukti Pesanan</button>
          <Link href="/" className="bg-white text-brown-dark border border-gray-200 py-3.5 rounded-xl text-sm font-semibold text-center hover:bg-cream transition">Kembali ke Beranda</Link>
        </div>
      </div>
    </div>
  );
}
