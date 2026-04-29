'use client';

import { useState } from 'react';
import Link from 'next/link';
import { updateProduct } from '../../actions';

export default function EditProductForm({ product, categories }: { product: any, categories: any[] }) {
  const initialImage = product?.image ? product.image : null;
  const [imagePreview, setImagePreview] = useState<string | null>(initialImage);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!product) return <div>Loading...</div>;

  const updateProductWithId = updateProduct.bind(null, product.id);

  return (
    <form action={updateProductWithId}>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        {/* LEFT: FORM FIELDS */}
        <div className="bg-white rounded-2xl border border-cream-dark p-7">
          <h2 className="text-base font-bold text-brown-dark mb-6 pb-4 border-b border-cream">Informasi Produk</h2>

          <div className="mb-5">
            <label className="block text-[13px] font-bold text-text-dark mb-1.5">Nama Produk <span className="text-pink">*</span></label>
            <input type="text" name="name" defaultValue={product.name} className="w-full px-3.5 py-2.5 border-[1.5px] border-cream-dark rounded-xl text-[13px] outline-none focus:border-pink transition bg-white" required />
          </div>

          <div className="mb-5">
            <label className="block text-[13px] font-bold text-text-dark mb-1.5">Kategori <span className="text-pink">*</span></label>
            <select name="category_id" defaultValue={product.category_id} className="w-full px-3.5 py-2.5 border-[1.5px] border-cream-dark rounded-xl text-[13px] outline-none focus:border-pink transition bg-white" required>
              <option value="">Pilih Kategori</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            <div>
              <label className="block text-[13px] font-bold text-text-dark mb-1.5">Harga (Rp) <span className="text-pink">*</span></label>
              <input type="number" name="price" defaultValue={product.price} className="w-full px-3.5 py-2.5 border-[1.5px] border-cream-dark rounded-xl text-[13px] outline-none focus:border-pink transition bg-white" min="0" required />
            </div>
            <div>
              <label className="block text-[13px] font-bold text-text-dark mb-1.5">Stok <span className="text-pink">*</span></label>
              <input type="number" name="stock" defaultValue={product.stock} className="w-full px-3.5 py-2.5 border-[1.5px] border-cream-dark rounded-xl text-[13px] outline-none focus:border-pink transition bg-white" min="0" required />
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-[13px] font-bold text-text-dark mb-1.5">Deskripsi</label>
            <textarea name="description" defaultValue={product.description || ''} className="w-full px-3.5 py-2.5 border-[1.5px] border-cream-dark rounded-xl text-[13px] outline-none focus:border-pink transition bg-white min-h-[100px] resize-y"></textarea>
          </div>

          <div className="flex items-center gap-3 py-3">
            <label className="relative w-12 h-[26px] cursor-pointer">
              <input type="checkbox" name="is_available" className="peer sr-only" defaultChecked={product.is_available} />
              <div className="absolute inset-0 bg-cream-dark rounded-full peer-checked:bg-pink transition-colors"></div>
              <div className="absolute top-[3px] left-[3px] w-5 h-5 bg-white rounded-full transition-transform peer-checked:translate-x-[22px] shadow-sm"></div>
            </label>
            <span className="text-[13px] font-bold text-text-dark">Produk Tersedia</span>
          </div>
        </div>

        {/* RIGHT: IMAGE UPLOAD */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl border border-cream-dark p-7">
            <h2 className="text-base font-bold text-brown-dark mb-6 pb-4 border-b border-cream">Foto Produk</h2>
            
            <div className={`relative border-2 border-dashed rounded-2xl overflow-hidden transition-all group ${imagePreview ? 'border-transparent p-0' : 'border-cream-dark p-8 hover:border-pink hover:bg-pink/5 text-center cursor-pointer'}`}>
              <input 
                type="file" 
                name="image" 
                accept="image/*" 
                onChange={handleImageChange}
                className="absolute inset-0 opacity-0 cursor-pointer z-10" 
              />
              
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="w-full h-[240px] object-cover rounded-xl" />
              ) : (
                <div className="pointer-events-none">
                  <div className="text-4xl mb-2.5 group-hover:scale-110 transition-transform">📷</div>
                  <p className="text-[13px] text-gray-500 mb-1">Klik atau seret gambar ke sini</p>
                  <p className="text-[11px] text-gray-400">JPG, PNG maks 2MB</p>
                </div>
              )}
            </div>
            <p className="text-[11px] text-gray-500 mt-3 text-center">Biarkan kosong jika tidak ingin mengubah foto</p>
          </div>

          <div className="flex gap-3 justify-end">
            <Link href="/admin/products" className="px-6 py-2.5 rounded-xl text-[13px] font-bold bg-cream text-text-dark hover:bg-cream-dark transition">Batal</Link>
            <button type="submit" className="px-6 py-2.5 rounded-xl text-[13px] font-bold bg-pink text-white hover:bg-[#D64A6C] hover:-translate-y-px hover:shadow-[0_4px_12px_rgba(232,88,122,0.25)] transition">💾 Update Produk</button>
          </div>
        </div>
      </div>
    </form>
  );
}
