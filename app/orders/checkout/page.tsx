import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import CheckoutClient from './CheckoutClient';
// import { auth } from '@/auth';

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedParams = await searchParams;
  
  // Parse items from query
  let itemIds: string[] = [];
  const itemsParam = resolvedParams['items[]'];
  
  if (Array.isArray(itemsParam)) {
    itemIds = itemsParam;
  } else if (typeof itemsParam === 'string') {
    itemIds = [itemsParam];
  }

  // If no items, we can show a fallback, but let's fetch products
  let products: any[] = [];
  if (itemIds.length > 0) {
    try {
      products = await prisma.product.findMany({
        where: { id: { in: itemIds.map(id => parseInt(id)) } }
      });
    } catch (e) {
      console.error(e);
    }
  }

  // Combine products with their quantities and sanitize Decimal objects for Client Components
  const checkoutItems = products.map(product => {
    const qtyParam = resolvedParams[`qty[${product.id}]`];
    const qty = typeof qtyParam === 'string' ? parseInt(qtyParam) : 1;
    
    // Convert Prisma Decimal to Number for Client Component props
    const sanitizedProduct = {
      ...product,
      price: Number(product.price)
    };

    return {
      product: sanitizedProduct,
      quantity: isNaN(qty) ? 1 : qty
    };
  });

  // Mock User
  const user = { name: "Test User", phone: "08123456789" };

  return (
    <div className="bg-cream min-h-[70vh] py-8 px-6">
      {/* GLOBAL BACK BUTTON */}
      <div className="max-w-6xl mx-auto mb-6">
        <Link href="/cart" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown-dark hover:text-pink transition">
          &larr; Kembali
        </Link>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* BREADCRUMB */}
        <div className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-brown-dark">Beranda</Link> / 
          <Link href="/products" className="hover:text-brown-dark ml-1">Katalog</Link> / 
          <span className="text-brown-dark font-semibold ml-1">Form Pemesanan</span>
        </div>

        {/* STEPPER */}
        <div className="flex justify-center mb-10">
          <div className="flex items-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border-2 border-pink bg-pink text-white flex items-center justify-center font-bold text-lg">✓</div>
              <span className="text-sm font-medium text-brown-dark">Pilih Kue</span>
            </div>
            <div className="w-16 h-0.5 bg-pink mb-6"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border-2 border-pink bg-pink text-white flex items-center justify-center font-bold text-lg">2</div>
              <span className="text-sm font-medium text-brown-dark">Detail Pesanan</span>
            </div>
            <div className="w-16 h-0.5 bg-pink/30 mb-6"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border-2 border-pink/30 bg-white text-pink flex items-center justify-center font-bold text-lg">3</div>
              <span className="text-sm font-medium text-brown-dark">Pembayaran</span>
            </div>
            <div className="w-16 h-0.5 bg-pink/30 mb-6"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border-2 border-pink/30 bg-white text-pink flex items-center justify-center font-bold text-lg">4</div>
              <span className="text-sm font-medium text-brown-dark">Konfirmasi</span>
            </div>
          </div>
        </div>

        {checkoutItems.length > 0 ? (
          <CheckoutClient initialItems={checkoutItems} user={user} />
        ) : (
          <div className="text-center py-20 text-gray-500">Tidak ada produk untuk dicheckout.</div>
        )}
      </div>
    </div>
  );
}
