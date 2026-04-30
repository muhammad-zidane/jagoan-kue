import { prisma } from '@/lib/prisma';
import { createCategory, deleteCategory } from './actions';
import { DeleteCategoryButton } from './components';

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { created_at: 'desc' }
  });

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">
        {/* TABEL KATEGORI */}
        <div className="bg-white rounded-2xl border border-cream-dark overflow-hidden flex flex-col h-fit">
          <div className="p-5 border-b border-cream-dark flex justify-between items-center bg-cream/30">
            <h2 className="font-bold text-brown-dark">Daftar Kategori</h2>
            <span className="text-xs bg-pink text-white px-2.5 py-1 rounded-full font-bold">{categories.length} Kategori</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#FAFAF8] border-b border-cream-dark">
                  <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide">Nama Kategori</th>
                  <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide">Slug</th>
                  <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide text-center">Jumlah Produk</th>
                  <th className="p-[12px_16px] text-[11px] font-bold text-gray-500 uppercase tracking-wide text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {categories.length > 0 ? categories.map((cat) => (
                  <tr key={cat.id} className="border-b border-cream-dark/50 hover:bg-[#FFFBF5] transition-colors group">
                    <td className="p-[14px_16px] align-middle">
                      <p className="font-bold text-text-dark text-[13px]">{cat.name}</p>
                      {cat.description && <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">{cat.description}</p>}
                    </td>
                    <td className="p-[14px_16px] text-[12px] text-gray-500 align-middle font-mono bg-gray-50/50">/{cat.slug}</td>
                    <td className="p-[14px_16px] align-middle text-center">
                      <span className="inline-block bg-cream px-2.5 py-1 rounded-md text-[11px] font-bold text-brown-dark">{cat._count.products}</span>
                    </td>
                    <td className="p-[14px_16px] align-middle text-right">
                      <form action={deleteCategory} className="inline-block">
                        <input type="hidden" name="id" value={cat.id} />
                        <DeleteCategoryButton categoryName={cat.name} productCount={cat._count.products} />
                      </form>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={4}>
                      <div className="text-center py-10 px-5 text-gray-500">
                        <div className="text-4xl mb-3">🏷️</div>
                        <h3 className="text-sm font-bold text-text-dark mb-1">Belum Ada Kategori</h3>
                        <p className="text-[12px]">Silakan tambah kategori baru di panel sebelah kanan.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* FORM TAMBAH KATEGORI */}
        <div className="bg-white rounded-2xl border border-cream-dark p-5 h-fit sticky top-24">
          <h2 className="font-bold text-brown-dark mb-4">Tambah Kategori Baru</h2>
          <form action={createCategory} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-[12px] font-bold text-gray-500 mb-1.5">Nama Kategori <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required 
                placeholder="Contoh: Kue Kering" 
                className="w-full border-[1.5px] border-cream-dark rounded-lg px-3.5 py-2 text-[13px] outline-none focus:border-pink transition bg-[#FAFAF8] focus:bg-white"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-[12px] font-bold text-gray-500 mb-1.5">Deskripsi Singkat</label>
              <textarea 
                id="description" 
                name="description" 
                rows={3}
                placeholder="Deskripsi kategori..." 
                className="w-full border-[1.5px] border-cream-dark rounded-lg px-3.5 py-2 text-[13px] outline-none focus:border-pink transition bg-[#FAFAF8] focus:bg-white resize-none"
              ></textarea>
            </div>
            <button type="submit" className="w-full bg-pink text-white font-bold text-[13px] py-2.5 rounded-lg hover:bg-[#D64A6C] transition shadow-md shadow-pink/20">
              ➕ Simpan Kategori
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
