'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function CartClient({ initialItems }: { initialItems: any[] }) {
  const [items, setItems] = useState<any[]>(initialItems);
  const [selectedIds, setSelectedIds] = useState<number[]>(initialItems.map(i => i.product.id));
  const router = useRouter();

  // Load from localStorage if the cart uses local storage
  useEffect(() => {
    const cartKey = 'jagoan-kue-cart';
    const existingCartStr = localStorage.getItem(cartKey);
    if (existingCartStr) {
      try {
        const cart = JSON.parse(existingCartStr);
        if (cart && cart.length > 0) {
          // Since we only store productId and quantity, we need to fetch product details.
          // For a quick fix, we fetch them via an API.
          fetch('/api/cart/details', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items: cart })
          })
          .then(res => res.json())
          .then(data => {
            setItems(data.items);
            setSelectedIds(data.items.map((i: any) => i.product.id));
          })
          .catch(console.error);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleToggleAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(items.map(i => i.product.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleItem = (id: number) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const saveToLocal = (newItems: any[]) => {
    const cartToSave = newItems.map(item => ({
      productId: item.product.id,
      quantity: item.quantity,
      note: item.note
    }));
    localStorage.setItem('jagoan-kue-cart', JSON.stringify(cartToSave));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleChangeQty = (id: number, delta: number) => {
    const newItems = items.map(item => {
      if (item.product.id === id) {
        let newQty = item.quantity + delta;
        if (newQty < 1) newQty = 1;
        if (newQty > item.product.stock) newQty = item.product.stock;
        return { ...item, quantity: newQty };
      }
      return item;
    });
    setItems(newItems);
    saveToLocal(newItems);
  };

  const handleRemoveSelected = async () => {
    const newItems = items.filter(item => !selectedIds.includes(item.product.id));
    setItems(newItems);
    setSelectedIds([]);
    saveToLocal(newItems);
  };

  const handleRemoveItem = async (id: number) => {
    const newItems = items.filter(item => item.product.id !== id);
    setItems(newItems);
    setSelectedIds(selectedIds.filter(i => i !== id));
    saveToLocal(newItems);
  };

  const handleCheckout = () => {
    if (selectedIds.length === 0) {
      alert('Pilih produk terlebih dahulu!');
      return;
    }
    
    const params = new URLSearchParams();
    items.forEach(item => {
      if (selectedIds.includes(item.product.id)) {
        params.append('items[]', item.product.id.toString());
        params.append(`qty[${item.product.id}]`, item.quantity.toString());
      }
    });
    
    router.push(`/orders/checkout?${params.toString()}`);
  };

  const selectedItems = items.filter(item => selectedIds.includes(item.product.id));
  const totalPrice = selectedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
      {/* KIRI: LIST ITEM */}
      <div className="bg-white rounded-2xl border border-cream-dark overflow-hidden shadow-sm">
        {items.length > 0 ? (
          <>
            {/* Select All */}
            <div className="flex items-center justify-between p-4 border-b border-cream-dark">
              <div className="flex items-center gap-3">
                <input 
                  type="checkbox" 
                  checked={selectedIds.length === items.length && items.length > 0}
                  onChange={handleToggleAll}
                  className="w-5 h-5 accent-brown-dark cursor-pointer"
                />
                <span className="text-sm font-bold text-brown-dark">Pilih Semua</span>
                <span className="text-sm text-gray-500 font-normal">({items.length})</span>
              </div>
              <button onClick={handleRemoveSelected} className="text-sm font-semibold text-pink hover:opacity-80 transition">
                Hapus
              </button>
            </div>

            {/* Items */}
            {items.map(item => (
              <div key={item.product.id} className="flex items-center gap-4 p-4 border-b border-cream-dark last:border-b-0">
                <input 
                  type="checkbox" 
                  checked={selectedIds.includes(item.product.id)}
                  onChange={() => handleToggleItem(item.product.id)}
                  className="w-5 h-5 accent-brown-dark cursor-pointer"
                />
                <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden border border-gray-100">
                  <Image 
                    src={item.product.image ? item.product.image : 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=200&q=80'}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-brown-dark mb-1">{item.product.name}</p>
                  <p className="text-sm font-bold text-brown-dark mb-2">
                    Rp{(item.product.price * item.quantity).toLocaleString('id-ID')}
                  </p>
                  <div className="flex items-center gap-3">
                    <button className="text-gray-400 hover:text-pink transition text-lg leading-none">&hearts;</button>
                    <button onClick={() => handleRemoveItem(item.product.id)} className="text-gray-400 hover:text-pink transition text-lg leading-none">&#128465;</button>
                    <div className="flex items-center border border-gray-300 rounded overflow-hidden h-7 ml-2">
                      <button onClick={() => handleChangeQty(item.product.id, -1)} className="px-2 text-sm font-bold text-brown-dark hover:bg-cream">&minus;</button>
                      <input 
                        type="number" 
                        value={item.quantity} 
                        readOnly
                        className="w-8 text-center text-xs font-semibold outline-none border-x border-gray-300" 
                      />
                      <button onClick={() => handleChangeQty(item.product.id, 1)} className="px-2 text-sm font-bold text-brown-dark hover:bg-cream">+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </>
        ) : (
          <div className="py-16 px-5 text-center text-gray-500">
            <p className="text-sm mb-4">Keranjang kamu masih kosong 🛒</p>
            <Link href="/products" className="inline-block bg-pink text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition">
              Belanja Sekarang
            </Link>
          </div>
        )}
      </div>

      {/* KANAN: RINGKASAN */}
      <div className="bg-white rounded-2xl border border-cream-dark p-6 sticky top-[90px] shadow-sm">
        <p className="text-base font-bold text-brown-dark mb-5">Ringkasan Belanja</p>
        <div className="flex justify-between items-center mb-4 pb-4 border-b border-cream-dark">
          <span className="text-sm font-semibold text-brown-dark">Total</span>
          <span className="text-lg font-bold text-brown-dark">Rp{totalPrice.toLocaleString('id-ID')}</span>
        </div>
        <input 
          type="text" 
          placeholder="Promo" 
          className="w-full border-[1.5px] border-pink rounded-xl px-4 py-3 text-sm font-semibold text-pink text-center placeholder:text-pink mb-3 outline-none"
        />
        <button onClick={handleCheckout} className="w-full bg-pink text-white rounded-xl py-3.5 text-sm font-bold hover:opacity-90 transition">
          Beli ({selectedIds.length})
        </button>
      </div>
    </div>
  );
}
