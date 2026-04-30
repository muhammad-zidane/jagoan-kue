'use client';

export function CategorySelect({ categories, defaultValue }: { categories: any[], defaultValue: string }) {
  return (
    <select 
      name="category" 
      defaultValue={defaultValue} 
      onChange={(e) => {
        // e.target.form?.submit() works in standard React, 
        // but Next.js router is better for SPA navigation. 
        // However, a simple form submit is fine since the form has action="/admin/products"
        e.target.form?.submit();
      }}
      className="bg-white border-[1.5px] border-[#F5E6CD] rounded-lg py-2.5 px-3.5 text-[13px] text-text-dark outline-none focus:border-pink cursor-pointer min-w-[160px]"
    >
      <option value="">Semua Kategori</option>
      {categories.map(cat => (
        <option key={cat.id} value={cat.id}>{cat.name}</option>
      ))}
    </select>
  );
}

export function DeleteProductButton({ productName }: { productName: string }) {
  return (
    <button 
      type="submit" 
      className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-red-50 text-red-600 hover:bg-red-100 transition" 
      onClick={(e) => { 
        if(!window.confirm(`Yakin hapus ${productName}?`)) {
          e.preventDefault();
        } 
      }}
    >
      🗑 Hapus
    </button>
  );
}
