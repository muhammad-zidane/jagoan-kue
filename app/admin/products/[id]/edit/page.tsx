import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import EditProductForm from './EditProductForm';
import { notFound } from 'next/navigation';

export default async function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const productId = parseInt(resolvedParams.id);

  if (isNaN(productId)) {
    notFound();
  }

  let product = null;
  let categories: any[] = [];
  
  try {
    product = await prisma.product.findUnique({
      where: { id: productId }
    });
    
    if (!product) {
      notFound();
    }
    
    categories = await prisma.category.findMany();
  } catch (error) {
    console.error("Database not ready yet or error:", error);
  }

  return (
    <>
      <div className="flex items-center gap-2 mb-6 text-[13px]">
        <Link href="/admin/products" className="text-gray-500 hover:text-pink transition">Produk</Link>
        <span className="text-gray-500">›</span>
        <span className="font-bold text-text-dark">Edit Produk</span>
      </div>

      <EditProductForm product={product} categories={categories} />
    </>
  );
}
