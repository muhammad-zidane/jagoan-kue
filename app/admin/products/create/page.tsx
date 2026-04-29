import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import CreateProductForm from './CreateProductForm';

export default async function AdminCreateProductPage() {
  let categories: any[] = [];
  try {
    categories = await prisma.category.findMany();
  } catch (error) {
    console.error("Database not ready yet or error:", error);
  }

  return (
    <>
      <div className="flex items-center gap-2 mb-6 text-[13px]">
        <Link href="/admin/products" className="text-gray-500 hover:text-pink transition">Produk</Link>
        <span className="text-gray-500">›</span>
        <span className="font-bold text-text-dark">Tambah Produk Baru</span>
      </div>

      <CreateProductForm categories={categories} />
    </>
  );
}
