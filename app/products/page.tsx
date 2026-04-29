import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';

async function getProductsData(searchParams: { category?: string }) {
  try {
    // Await searchParams in Next.js 15+ if it's treated as a promise in Server Components,
    // but typically it's an awaited prop in Page props: `searchParams: Promise<{ category?: string }>`
    // Assuming Next 15 App router where searchParams is a Promise
    const resolvedParams = await searchParams;
    const categorySlug = resolvedParams?.category;

    const whereClause: any = {};
    if (categorySlug) {
      whereClause.slug = categorySlug;
    }

    const categories = await prisma.category.findMany({
      where: whereClause,
      include: {
        products: {
          where: { is_available: true }
        }
      }
    });

    return categories;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const resolvedParams = await searchParams;
  const categories = await getProductsData(resolvedParams);

  return (
    <>
      {/* GLOBAL BACK BUTTON */}
      <div className="max-w-6xl mx-auto mt-4 px-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown-dark hover:text-pink transition">
          &larr; Kembali
        </Link>
      </div>

      {/* PAGE HEADER */}
      <div className="bg-cream py-12 px-6 text-center mt-4">
        <h1 className="font-display text-4xl font-extrabold text-brown-dark">Produk Kami</h1>
      </div>

      {/* PRODUK PER KATEGORI */}
      {categories.length > 0 ? categories.map((category, index) => (
        <section key={category.id} className={`py-12 px-6 ${index % 2 === 0 ? 'bg-white' : 'bg-cream'}`}>
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-center text-brown-dark mb-8">
              {category.name}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.products.length > 0 ? category.products.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition transform hover:-translate-y-1">
                  <div className="relative h-48 w-full group">
                    <Image 
                      src={product.image ? product.image : 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80'}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-brown-dark text-lg mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-3 leading-relaxed">{product.description}</p>
                    <Link href={`/products/${product.slug}`} className="inline-flex items-center text-sm font-semibold text-brown-dark hover:text-pink transition">
                      Pesan Sekarang &rarr;
                    </Link>
                  </div>
                </div>
              )) : (
                <p className="col-span-full text-center text-gray-500 py-10">Belum ada produk di kategori ini.</p>
              )}
            </div>
          </div>
        </section>
      )) : (
        <section className="py-20 px-6 text-center text-gray-500">
          <p>Belum ada kategori produk.</p>
        </section>
      )}
    </>
  );
}
