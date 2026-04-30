'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface AddToCartFormProps {
  productId: number;
  price: number;
  stock: number;
  isAuthenticated: boolean;
}

export default function AddToCartForm({ productId, price, stock, isAuthenticated }: AddToCartFormProps) {
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const router = useRouter();

  const handleQtyChange = (delta: number) => {
    let newQty = qty + delta;
    if (newQty < 1) newQty = 1;
    if (newQty > stock) newQty = stock;
    setQty(newQty);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = parseInt(e.target.value);
    if (isNaN(val) || val < 1) val = 1;
    if (val > stock) val = stock;
    setQty(val);
  };

  const subtotal = price * qty;

  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    try {
      // Save cart to localStorage
      const cartKey = 'jagoan-kue-cart';
      const existingCartStr = localStorage.getItem(cartKey);
      let cart = existingCartStr ? JSON.parse(existingCartStr) : [];
      
      const existingItemIndex = cart.findIndex((item: any) => item.productId === productId);
      
      if (existingItemIndex >= 0) {
        cart[existingItemIndex].quantity += qty;
        cart[existingItemIndex].note = note || cart[existingItemIndex].note;
      } else {
        cart.push({
          productId,
          quantity: qty,
          note
        });
      }
      
      localStorage.setItem(cartKey, JSON.stringify(cart));
      
      // Dispatch event for navbar to update cart count
      window.dispatchEvent(new Event('cartUpdated'));

      // Show temporary success feedback
      setIsAdded(true);
      setTimeout(() => {
        setIsAdded(false);
        setQty(1);
        setNote('');
      }, 2000);
      
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan saat menambahkan ke keranjang');
    }
  };

  return (
    <div className="bg-white rounded-xl border border-cream-dark p-5 shadow-sm">
      <p className="text-sm font-bold text-brown-dark mb-4">Atur Jumlah dan Catatan</p>

      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
          <button 
            type="button"
            onClick={() => handleQtyChange(-1)} 
            className="px-3 py-1 text-lg font-semibold text-brown-dark hover:bg-cream transition"
          >
            &minus;
          </button>
          <input 
            type="number" 
            value={qty} 
            onChange={handleInputChange}
            className="w-12 text-center border-l border-r border-gray-300 py-1 text-sm font-semibold outline-none"
            min="1"
            max={stock}
          />
          <button 
            type="button"
            onClick={() => handleQtyChange(1)} 
            className="px-3 py-1 text-lg font-semibold text-brown-dark hover:bg-cream transition"
          >
            +
          </button>
        </div>
        <p className="text-sm text-gray-500">
          Stok Total: <span className="font-bold text-brown-dark">{stock}</span>
        </p>
      </div>

      <label className="block text-sm font-semibold text-brown-dark mb-1.5">Catatan (opsional)</label>
      <textarea 
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3} 
        className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-cream focus:border-pink outline-none mb-4 resize-none"
        placeholder="Contoh: Tulisan di kue, warna, ukuran..."
      ></textarea>

      <div className="flex justify-between items-center py-3 border-t border-cream-dark mb-3">
        <span className="text-sm text-gray-500">Subtotal</span>
        <span className="text-base font-bold text-brown-dark">
          Rp{subtotal.toLocaleString('id-ID')}
        </span>
      </div>

      <button 
        onClick={handleAddToCart}
        disabled={isAdded}
        className={`w-full border-none py-3 rounded-lg text-sm font-bold transition flex items-center justify-center gap-2 ${
          isAdded 
            ? 'bg-green-500 text-white shadow-[0_4px_12px_rgba(34,197,94,0.3)] animate-bump' 
            : 'bg-pink text-white hover:opacity-90 shadow-[0_4px_12px_rgba(232,88,122,0.3)] hover:-translate-y-0.5'
        }`}
      >
        {isAdded ? (
          <>
            <span>✅</span> Berhasil Ditambahkan
          </>
        ) : (
          <>
            <span>🛒</span> + Keranjang
          </>
        )}
      </button>
    </div>
  );
}
