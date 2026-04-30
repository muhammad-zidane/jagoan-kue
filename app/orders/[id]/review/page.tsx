import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { submitReview } from './actions';

export default async function OrderReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) return notFound();

  const order = await prisma.order.findUnique({ where: { id: Number(id) } });
  if (!order || String(order.user_id) !== session.user.id || order.status !== 'completed') return notFound();

  return (
    <div className="bg-cream min-h-screen">
      {/* Header */}
      <div style={{ backgroundColor: 'var(--brown-dark)' }} className="py-10 px-6 text-center">
        <h1 className="font-display text-3xl font-bold text-white mb-2">Berikan Ulasan</h1>
        <p className="text-white/60 text-sm">Bagaimana pengalaman kamu berbelanja di Jagoan Kue?</p>
      </div>

      <div className="max-w-xl mx-auto px-6 -mt-6 pb-16">
        <Link href="/orders" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown-dark hover:text-pink transition mb-4">
          ← Batal dan Kembali
        </Link>

        <div className="bg-white rounded-2xl border border-gray-100 p-8">
          <form action={submitReview}>
            <input type="hidden" name="order_id" value={order.id} />

            <div className="mb-5">
              <label className="text-sm font-semibold text-brown-dark mb-2 block">
                Tampilkan sebagai (Gelar / Peran) <span className="font-normal text-gray-500">(Opsional)</span>
              </label>
              <input
                type="text"
                name="role"
                placeholder="Contoh: Pecinta Kue, Karyawan Swasta..."
                className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm bg-cream outline-none focus:border-pink transition"
              />
            </div>

            <div className="mb-5">
              <label className="text-sm font-semibold text-brown-dark mb-2 block">Ulasan Kamu</label>
              <textarea
                name="text"
                required
                placeholder="Ceritakan bagaimana rasa kuenya, pengirimannya, atau pelayanannya..."
                className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm bg-cream outline-none focus:border-pink transition min-h-[120px] resize-y"
              ></textarea>
            </div>

            <button type="submit" className="w-full bg-pink text-white rounded-lg py-3.5 text-sm font-bold hover:opacity-85 transition mt-2">
              Kirim Ulasan
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
