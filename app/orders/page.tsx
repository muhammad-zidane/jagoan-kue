import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { auth } from '@/auth';

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <div className="min-h-[70vh] bg-cream flex flex-col items-center justify-center p-6">
        <div className="text-6xl mb-6 opacity-80">🛍️</div>
        <h2 className="text-2xl font-bold text-brown-dark mb-4 font-display">Belum Masuk</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">
          Silakan masuk ke akun Anda terlebih dahulu untuk melihat daftar pesanan Anda.
        </p>
        <Link href="/login" className="bg-pink hover:bg-[#E06488] text-white px-8 py-3.5 rounded-full font-bold shadow-lg hover:-translate-y-1 transition-all">
          Masuk Sekarang
        </Link>
      </div>
    );
  }

  const orders = await prisma.order.findMany({
    where: { user_id: Number(session.user.id) },
    orderBy: { created_at: 'desc' },
    include: {
      order_items: {
        include: {
          product: true,
        }
      }
    }
  });

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold uppercase tracking-wider">Menunggu Pembayaran</span>;
      case 'processing':
        return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">Diproses</span>;
      case 'completed':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider">Selesai</span>;
      case 'cancelled':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold uppercase tracking-wider">Dibatalkan</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wider">{status}</span>;
    }
  };

  return (
    <div className="bg-cream min-h-screen py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-brown-dark mb-2 font-display">Pesanan Saya</h1>
        <p className="text-gray-500 mb-10">Lacak dan kelola semua pesanan kue lezat Anda di sini.</p>

        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-pink/10">
            <div className="text-6xl mb-6 opacity-50">🍰</div>
            <h3 className="text-xl font-bold text-brown-dark mb-3">Belum ada pesanan</h3>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">
              Anda belum membuat pesanan apapun. Yuk, jelajahi katalog kami dan temukan kue favorit Anda!
            </p>
            <Link href="/products" className="inline-block bg-brown-dark hover:bg-black text-white px-8 py-3 rounded-full font-bold transition-all shadow-md">
              Lihat Katalog Kue
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="border-b border-gray-100 bg-gray-50 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-1">Tanggal Pesanan</p>
                    <p className="text-sm font-semibold text-brown-dark">
                      {new Date(order.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-1">Kode Pesanan</p>
                    <p className="text-sm font-bold text-pink">{order.order_code}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-1">Total</p>
                    <p className="text-sm font-bold text-brown-dark">
                      Rp {Number(order.total_price).toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="sm:ml-auto">
                    {getStatusBadge(order.status)}
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-4">
                    {order.order_items.map((item) => (
                      <div key={item.id} className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-cream rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0 border border-gray-100">
                          {item.product.image ? (
                            <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-2xl">🧁</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-brown-dark text-sm sm:text-base line-clamp-1">{item.product.name}</h4>
                          <p className="text-sm text-gray-500">{item.quantity} x Rp {Number(item.price).toLocaleString('id-ID')}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {order.status === 'pending' && (
                    <div className="mt-6 pt-6 border-t border-gray-100 flex justify-end">
                      <Link 
                        href={`/orders/${order.id}/payment`}
                        className="bg-pink hover:bg-[#E06488] text-white px-6 py-2.5 rounded-lg font-bold shadow-md hover:-translate-y-0.5 transition-all text-sm"
                      >
                        Selesaikan Pembayaran
                      </Link>
                    </div>
                  )}

                  {order.status === 'completed' && (
                    <div className="mt-6 pt-6 border-t border-gray-100 flex justify-end">
                      <Link 
                        href={`/orders/${order.id}/review`}
                        className="bg-white border-2 border-pink text-pink hover:bg-pink hover:text-white px-6 py-2.5 rounded-lg font-bold shadow-sm hover:-translate-y-0.5 transition-all text-sm"
                      >
                        🌟 Berikan Ulasan
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
