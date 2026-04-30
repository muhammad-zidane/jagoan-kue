import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';

// In a real app we'd fetch these from the database using Prisma.
// For now, since npm install might still be running or Prisma client isn't generated,
// we will wrap the db call in a try/catch and fallback to empty arrays so the page still renders.
async function getHomeData() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { products: true }
        }
      }
    });
    
    const featuredProducts = await prisma.product.findMany({
      where: { is_available: true },
      take: 3
    });
    
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { created_at: 'desc' },
      take: 3
    });
    
    return { categories, featuredProducts, testimonials };
  } catch (error) {
    console.error("Prisma error, falling back to empty data:", error);
    return { categories: [], featuredProducts: [], testimonials: [] };
  }
}

export default async function Home() {
  const { categories, featuredProducts, testimonials } = await getHomeData();

  return (
    <>
      {/* HERO */}
      <section className="bg-cream py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex-1 max-w-xl text-center md:text-left">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-brown-dark mb-4 opacity-0-init animate-fade-up">
              Kue Lezat, Dikirim<br />
              Hangat ke <span className="text-pink">Pintumu</span>
            </h1>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 opacity-0-init animate-fade-up animation-delay-100">
              Menyediakan Bermacam-macam kue yang<br />dibuat oleh cinta
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start opacity-0-init animate-fade-up animation-delay-200">
              <Link href="/orders" className="bg-brown-dark text-white px-6 py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition text-center">
                Pemesanan
              </Link>
              <Link href="/products" className="border-2 border-brown-dark text-brown-dark px-6 py-3 rounded-lg font-semibold text-sm hover:bg-cream-dark transition text-center">
                Katalog
              </Link>
            </div>
          </div>
          <div className="flex-1 flex justify-center mt-10 md:mt-0 animate-float">
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
              {/* Note: using unoptimized for external URLs or placeholders */}
              <Image 
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80" 
                alt="Kue Lezat" 
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* KATEGORI */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-brown-dark mb-10">
            Jelajahi Kategori
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {categories.length > 0 ? categories.map((category, idx) => (
              <Link href={`/products?category=${category.slug}`} key={category.id} className={`group rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition transform block opacity-0-init animate-fade-up animation-delay-${(idx % 3) * 100 + 100}`}>
                <div className="relative h-48 w-full">
                  <Image 
                    src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80" 
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    unoptimized
                  />
                </div>
                <div className="bg-cream-dark p-4">
                  <h3 className="font-semibold text-brown-dark">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category._count.products} Produk</p>
                </div>
              </Link>
            )) : (
              <p className="col-span-full text-center text-gray-500">Belum ada kategori.</p>
            )}
          </div>
        </div>
      </section>

      {/* PRODUK UNGGULAN */}
      <section className="bg-cream py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-brown-dark mb-10">
            Produk Unggulan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.length > 0 ? featuredProducts.map((product, idx) => (
              <div key={product.id} className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition transform opacity-0-init animate-fade-up animation-delay-${(idx % 3) * 100 + 100}`}>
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
                  <h3 className="font-bold text-brown-dark text-lg mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-pink text-lg">
                      Rp {Number(product.price).toLocaleString('id-ID')}
                    </span>
                    <Link href={`/products/${product.slug}`} className="text-sm font-semibold text-brown-dark hover:opacity-70 transition">
                      Pesan Sekarang &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            )) : (
              <p className="col-span-full text-center text-gray-500">Belum ada produk.</p>
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONI */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brown-dark mb-2">
              Testimoni
            </h2>
            <p className="text-sm text-gray-500">Yang orang-orang rasakan.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.length > 0 ? testimonials.map((t, idx) => (
              <div key={t.id} className={`bg-cream rounded-2xl p-6 border border-cream-dark opacity-0-init animate-fade-up animation-delay-${(idx % 3) * 100 + 100}`}>
                <p className="text-gray-700 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-pink text-white font-bold flex items-center justify-center shrink-0">
                    {t.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-brown-dark">{t.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            )) : (
              <p className="col-span-full text-center text-gray-500">Belum ada testimoni.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
