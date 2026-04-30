import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import Link from 'next/link';
import { signOut } from '@/auth';
import ProfileClient from './ProfileClient';

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user) {
    return (
      <div className="min-h-[70vh] bg-cream flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-bold text-brown-dark mb-4 font-display">Belum Masuk</h2>
        <Link href="/login" className="bg-pink text-white px-8 py-3 rounded-full font-bold">Masuk Sekarang</Link>
      </div>
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: Number(session.user.id) },
    include: { orders: true },
  });

  if (!user) return null;

  const orderCount = user.orders.length;
  const activeOrders = user.orders.filter(o => o.status === 'pending' || o.status === 'processing').length;
  const totalSpent = user.orders.filter(o => o.status === 'completed').reduce((s, o) => s + Number(o.total_price), 0);
  const initials = user.name.substring(0, 2).toUpperCase();

  return (
    <div className="bg-cream min-h-screen">
      <div className="max-w-5xl mx-auto px-6 pt-4 pb-16">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown-dark hover:text-pink transition mb-6">
          ← Kembali
        </Link>

        <h1 className="font-display text-3xl font-bold text-brown-dark mb-1">Info Akun</h1>
        <p className="text-sm text-gray-500 mb-7">Kelola informasi pribadi dan pengaturan akunmu</p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center hover:-translate-y-0.5 transition-transform">
            <div className="text-2xl mb-1">📦</div>
            <p className="text-2xl font-extrabold">{orderCount}</p>
            <p className="text-xs text-gray-500">Total Pesanan</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center hover:-translate-y-0.5 transition-transform">
            <div className="text-2xl mb-1">🔄</div>
            <p className="text-2xl font-extrabold">{activeOrders}</p>
            <p className="text-xs text-gray-500">Pesanan Aktif</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center hover:-translate-y-0.5 transition-transform">
            <div className="text-2xl mb-1">💰</div>
            <p className="text-2xl font-extrabold">Rp {Math.round(totalSpent / 1000)}rb</p>
            <p className="text-xs text-gray-500">Total Belanja</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-5">
          {/* Avatar Card */}
          <div className="w-full md:w-[220px] shrink-0 bg-white rounded-2xl border border-gray-100 p-6 flex flex-col items-center gap-2.5">
            <div className="w-20 h-20 rounded-full bg-[#F9C5D1] flex items-center justify-center text-2xl font-bold text-[#5C3D2E]">{initials}</div>
            <p className="text-sm font-bold text-center">{user.name}</p>
            <p className="text-xs text-gray-500 text-center break-all">{user.email}</p>
            <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">{orderCount >= 5 ? '⭐ Pelanggan Setia' : '👤 Pelanggan'}</span>
            <p className="text-[11px] text-gray-500">Bergabung sejak {new Date(user.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>

            <div className="w-full mt-1 space-y-1.5">
              {user.role === 'admin' && (
                <Link href="/admin" className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm text-white font-bold bg-pink hover:bg-[#D64A6C] transition shadow-md shadow-pink/20">
                  ⚙️ Admin Dashboard <span className="ml-auto text-xs opacity-70">→</span>
                </Link>
              )}
              <Link href="/orders" className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm text-brown-dark bg-cream hover:bg-gray-100 transition">📋 Riwayat Pesanan <span className="ml-auto text-xs text-gray-400">→</span></Link>
              <Link href="/cart" className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm text-brown-dark bg-cream hover:bg-gray-100 transition">🛒 Keranjang <span className="ml-auto text-xs text-gray-400">→</span></Link>
              <Link href="/products" className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm text-brown-dark bg-cream hover:bg-gray-100 transition">🎂 Katalog Produk <span className="ml-auto text-xs text-gray-400">→</span></Link>
            </div>

            <form action={async () => { 'use server'; await signOut({ redirectTo: '/login' }); }} className="w-full">
              <button type="submit" className="w-full bg-pink text-white rounded-xl py-2.5 text-sm font-semibold hover:opacity-85 transition mt-2 flex items-center justify-center gap-1.5">🚪 Keluar</button>
            </form>
          </div>

          {/* Data Pribadi */}
          <ProfileClient user={{ id: user.id, name: user.name, email: user.email, created_at: user.created_at.toISOString() }} />
        </div>
      </div>
    </div>
  );
}
