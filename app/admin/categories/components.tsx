'use client';

export function DeleteCategoryButton({ categoryName, productCount }: { categoryName: string, productCount: number }) {
  return (
    <button 
      type="submit" 
      className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-red-50 text-red-600 hover:bg-red-100 transition" 
      onClick={(e) => { 
        if (productCount > 0) {
          if (!window.confirm(`Peringatan: Kategori "${categoryName}" memiliki ${productCount} produk! Menghapus kategori ini juga akan MENGHAPUS SEMUA PRODUK di dalamnya. Lanjutkan?`)) {
            e.preventDefault();
          }
        } else {
          if (!window.confirm(`Yakin hapus kategori ${categoryName}?`)) {
            e.preventDefault();
          }
        }
      }}
    >
      🗑 Hapus
    </button>
  );
}
