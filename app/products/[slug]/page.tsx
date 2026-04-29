import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToCartForm from './AddToCartForm';
import { prisma } from '@/lib/prisma';
// import { auth } from '@/auth';

// Again, wrapped in try/catch to prevent crashes if DB isn't fully set up yet
async function getProduct(slug: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { slug }
    });
    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.slug);

  if (!product) {
    // If DB fails or product doesn't exist, we can show a placeholder or 404
    // For migration preview purposes, let's just 404
    notFound();
  }

  // const session = await auth();
  const session = null; // Mocked

  return (
    <>
      <div className="bg-cream min-h-[70vh] py-10 px-6">
        {/* GLOBAL BACK BUTTON */}
        <div className="max-w-6xl mx-auto mb-6">
          <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown-dark hover:text-pink transition">
            &larr; Kembali
          </Link>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.2fr_0.8fr] gap-10 items-start">
          {/* Gambar */}
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-lg">
            <Image 
              src={product.image ? product.image : 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80'}
              alt={product.name}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Info Produk */}
          <div>
            <h1 className="text-2xl font-bold text-brown-dark mb-1.5">{product.name}</h1>
            <p className="text-xs text-gray-500 mb-4">30+ Barang Telah Terjual</p>
            <p className="text-2xl font-bold text-brown-dark mb-4 pb-4 border-b-2 border-pink/30">
              Rp{Number(product.price).toLocaleString('id-ID')}
            </p>
            
            <p className="text-sm font-semibold text-brown-dark mb-2.5">Detail Produk:</p>
            <p className="text-sm text-gray-500 leading-relaxed">
              {product.description || 'Tidak ada deskripsi untuk produk ini.'}
            </p>
          </div>

          {/* Widget Keranjang */}
          <AddToCartForm 
            productId={product.id} 
            price={Number(product.price)} 
            stock={product.stock}
            isAuthenticated={!!session}
          />
        </div>
      </div>
    </>
  );
}
