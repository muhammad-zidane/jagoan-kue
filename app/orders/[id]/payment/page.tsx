import Link from 'next/link';
import PaymentClient from './PaymentClient';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { auth } from '@/auth';

// const prisma = new PrismaClient();

export default async function PaymentPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const orderId = resolvedParams.id;

  const orderIdParsed = parseInt(orderId);
  if (isNaN(orderIdParsed)) return notFound();

  const session = await auth();
  if (!session || !session.user || !session.user.email) {
    return notFound();
  }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return notFound();

  // Fetch from database using Prisma
  const orderData = await prisma.order.findUnique({ 
    where: { id: orderIdParsed }, 
    include: { 
      order_items: { include: { product: true } }, 
      payments: true 
    } 
  });

  if (!orderData || orderData.user_id !== user.id) {
    return notFound();
  }

  // Explicitly map required properties and convert Decimals to Numbers
  const order = {
    id: orderData.id,
    created_at: orderData.created_at,
    total_price: Number(orderData.total_price),
    shipping_address: orderData.shipping_address,
    orderItems: orderData.order_items.map(item => ({
      id: item.id,
      quantity: item.quantity,
      price: Number(item.price),
      product: {
        id: item.product.id,
        name: item.product.name,
        image: item.product.image,
        price: Number(item.product.price)
      }
    })),
    payment: orderData.payments[0] ? {
      payment_method: orderData.payments[0].payment_method,
      amount: Number(orderData.payments[0].amount),
      status: orderData.payments[0].status
    } : null
  };

  return (
    <div className="bg-cream min-h-[70vh] py-8 px-6">
      <div className="max-w-6xl mx-auto mb-6">
        <Link href="/orders/checkout" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown-dark hover:text-pink transition">
          &larr; Kembali
        </Link>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-brown-dark">Beranda</Link> / 
          <span className="text-brown-dark font-semibold ml-1">Konfirmasi Pembayaran</span>
        </div>

        {/* STEPPER */}
        <div className="flex justify-center mb-10">
          <div className="flex items-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-pink text-white flex items-center justify-center font-bold text-lg">✓</div>
              <span className="text-sm font-medium text-brown-dark">Pilih Kue</span>
            </div>
            <div className="w-16 h-0.5 bg-pink mb-6"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-pink text-white flex items-center justify-center font-bold text-lg">✓</div>
              <span className="text-sm font-medium text-brown-dark">Detail Pesanan</span>
            </div>
            <div className="w-16 h-0.5 bg-pink mb-6"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border-2 border-pink bg-pink text-white flex items-center justify-center font-bold text-lg">3</div>
              <span className="text-sm font-medium text-brown-dark">Pembayaran</span>
            </div>
            <div className="w-16 h-0.5 bg-pink/30 mb-6"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border-2 border-pink/30 bg-white text-pink flex items-center justify-center font-bold text-lg">4</div>
              <span className="text-sm font-medium text-brown-dark">Konfirmasi</span>
            </div>
          </div>
        </div>

        <PaymentClient order={order} user={user} />
      </div>
    </div>
  );
}
