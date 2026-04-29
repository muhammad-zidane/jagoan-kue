import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

// Server Action for deleting a product
async function deleteProduct(formData: FormData) {
  'use server';
  const id = parseInt(formData.get('id') as string);
  try {
    await prisma.product.delete({ where: { id } });
    revalidatePath('/admin/products');
  } catch (error) {
    console.error('Failed to delete product', error);
  }
}

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string, category?: string }>
}) {
  const resolvedParams = await searchParams;
  const search = resolvedParams?.search || '';
  const categoryId = resolvedParams?.category ? parseInt(resolvedParams.category) : undefined;

  let products: any[] = [];
  let categories: any[] = [];
  let totalProducts = 0;
  let lowStockProducts = 0;
  let outOfStockProducts = 0;

  try {
    categories = await prisma.category.findMany();

    const whereClause: any = {};
    if (search) {
      whereClause.name = { contains: search };
    }
    if (categoryId) {
      whereClause.category_id = categoryId;
    }

    products = await prisma.product.findMany({
      where: whereClause,
      include: { category: true },
      orderBy: { id: 'desc' }
    });

    const allProducts = await prisma.product.findMany();
    totalProducts = allProducts.length;
    lowStockProducts = allProducts.filter(p => p.stock > 0 && p.stock <= 5).length;
    outOfStockProducts = allProducts.filter(p => p.stock === 0).length;

  } catch (error) {
    console.error("Database not ready yet or error:", error);
  }

  return (
    <>
      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(92,51,23,0.08)] transition-all">
          <div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-xl mb-3">📦</div>
          <p className="text-[28px] font-extrabold text-text-dark mb-0.5">{totalProducts}</p>
          <p className="text-xs text-gray-500 mt-1">Total Produk</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(92,51,23,0.08)] transition-all">
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center text-xl mb-3">⚠️</div>
          <p className="text-[28px] font-extrabold text-text-dark mb-0.5">{lowStockProducts}</p>
          <p className="text-xs text-gray-500 mt-1">Stok Rendah</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(92,51,23,0.08)] transition-all">
          <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center text-xl mb-3">❌</div>
          <p className="text-[28px] font-extrabold text-text-dark mb-0.5">{outOfStockProducts}</p>
          <p className="text-xs text-gray-500 mt-1">Stok Habis</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#EDE0D4] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(92,51,23,0.08)] transition-all">
          <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl mb-3">📂</div>
          <p className="text-[28px] font-extrabold text-text-dark mb-0.5">{categories.length}</p>
          <p className="text-xs text-gray-500 mt-1">Kategori</p>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-5">
        <form method="GET" action="/admin/products" className="flex flex-1 flex-col sm:flex-row gap-3 w-full">
          <div className="relative max-w-[360px] flex-1">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm">🔍</span>
            <input 
              type="text" 
              name="search" 
              defaultValue={search} 
              placeholder="Cari produk..." 
              className="w-full bg-white border-[1.5px] border-[#F5E6CD] rounded-lg py-2.5 pl-10 pr-3.5 text-[13px] outline-none focus:border-pink transition"
            />
          </div>
          <select 
            name="category" 
            defaultValue={categoryId || ''} 
            onChange={(e) => e.target.form?.submit()}
            className="bg-white border-[1.5px] border-[#F5E6CD] rounded-lg py-2.5 px-3.5 text-[13px] text-text-dark outline-none focus:border-pink cursor-pointer min-w-[160px]"
          >
            <option value="">Semua Kategori</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </form>
        <Link href="/admin/products/create" className="inline-flex items-center gap-2 bg-pink text-white px-5 py-2.5 rounded-lg text-[13px] font-bold shadow-[0_4px_12px_rgba(232,88,122,0.25)] hover:bg-[#D64A6C] hover:-translate-y-px hover:shadow-[0_6px_16px_rgba(232,88,122,0.35)] transition whitespace-nowrap">
          ➕ Tambah Produk
        </Link>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-[#EDE0D4] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">#</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Produk</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Kategori</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Harga</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Stok</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Status</th>
                <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide bg-cream border-b border-[#F5E6CD]">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? products.map((product, i) => (
                <tr key={product.id} className="hover:bg-[#FFFBF5] transition-colors group">
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] font-bold text-gray-500 align-middle group-last:border-none">{i + 1}</td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] align-middle group-last:border-none">
                    <div className="flex items-center gap-3">
                      <Image 
                        src={product.image ? product.image : 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=100&q=60'}
                        alt={product.name}
                        width={48} height={48}
                        className="rounded-lg object-cover border-2 border-cream shrink-0"
                        unoptimized
                      />
                      <div>
                        <p className="font-bold text-text-dark">{product.name}</p>
                        <p className="text-[11px] text-gray-500 mt-0.5">{product.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] align-middle group-last:border-none">{product.category?.name || '-'}</td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] font-bold text-brown-dark align-middle group-last:border-none">Rp {product.price.toLocaleString('id-ID')}</td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] align-middle group-last:border-none">
                    {product.stock === 0 ? (
                      <span className="font-bold text-red-500">Habis</span>
                    ) : product.stock <= 5 ? (
                      <span className="font-bold text-yellow-500">{product.stock} pcs</span>
                    ) : (
                      <span className="font-bold text-green-500">{product.stock} pcs</span>
                    )}
                  </td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] align-middle group-last:border-none">
                    {product.is_available ? (
                      <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-green-100 text-green-800">Tersedia</span>
                    ) : (
                      <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-100 text-red-800">Nonaktif</span>
                    )}
                  </td>
                  <td className="p-[14px_16px] text-[13px] border-b border-[#FBF3E8] align-middle group-last:border-none">
                    <div className="flex gap-1.5">
                      <Link href={`/admin/products/${product.id}/edit`} className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-blue-50 text-blue-600 hover:bg-blue-100 transition">✏️ Edit</Link>
                      <form action={deleteProduct}>
                        <input type="hidden" name="id" value={product.id} />
                        <button type="submit" className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-red-50 text-red-600 hover:bg-red-100 transition" onClick={(e) => { if(!confirm(`Yakin hapus ${product.name}?`)) e.preventDefault() }}>🗑 Hapus</button>
                      </form>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7}>
                    <div className="text-center py-[60px] px-5 text-gray-500">
                      <div className="text-5xl mb-3">📭</div>
                      <h3 className="text-base font-bold text-text-dark mb-1">Belum Ada Produk</h3>
                      <p className="text-[13px]">Mulai tambahkan produk pertamamu!</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
