import Link from 'next/link';
import CartClient from './CartClient';
// import { auth } from '@/auth';

export default async function CartPage() {
  // const session = await auth();
  
  // For the migration, let's fetch a mocked initial cart state.
  // In a real app, you would fetch the user's cart from the database or cookies.
  const initialCartItems: any[] = [
    // Mock item for UI demonstration
    // { product: { id: 1, name: "Kue Coklat", price: 50000, image: null, stock: 10 }, quantity: 2 }
  ];

  return (
    <div className="bg-cream min-h-[70vh] py-8 px-6">
      {/* GLOBAL BACK BUTTON */}
      <div className="max-w-6xl mx-auto mb-6">
        <Link href="javascript:history.back()" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown-dark hover:text-pink transition">
          &larr; Kembali
        </Link>
      </div>

      <div className="max-w-6xl mx-auto pb-16">
        <h1 className="text-lg font-bold text-brown-dark mb-5">Keranjang</h1>
        <CartClient initialItems={initialCartItems} />
      </div>
    </div>
  );
}
