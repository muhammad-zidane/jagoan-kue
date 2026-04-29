import Link from 'next/link';
import PaymentClient from './PaymentClient';
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

export default async function PaymentPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const orderId = resolvedParams.id;

  // Mocking order data for migration preview
  // In a real app, fetch from database using Prisma:
  // const order = await prisma.order.findUnique({ where: { id: parseInt(orderId) }, include: { orderItems: { include: { product: true } }, payment: true } });
  
  const order = {
    id: parseInt(orderId),
    created_at: new Date().toISOString(),
    total_price: 150000,
    shipping_address: "Jl. Sudirman No. 1",
    orderItems: [
      { product: { name: "Kue Coklat", price: 75000, image: null }, quantity: 2 }
    ],
    payment: {
      payment_method: 'bca',
    }
  };

  const user = { name: "Test User" };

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
