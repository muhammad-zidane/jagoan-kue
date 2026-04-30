'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function CheckoutClient({ initialItems, user }: { initialItems: any[], user: any }) {
  const [items, setItems] = useState(initialItems);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: '',
    shipping_address: '',
    delivery_date: '',
    delivery_time: '',
    payment_method: 'bca',
    notes: '',
  });
  const router = useRouter();

  const handleQtyChange = (index: number, delta: number) => {
    setItems(prev => {
      const newItems = [...prev];
      const maxStock = newItems[index].product.stock;
      let newQty = newItems[index].quantity + delta;
      if (newQty < 1) newQty = 1;
      if (newQty > maxStock) newQty = maxStock;
      newItems[index].quantity = newQty;
      return newItems;
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const ongkir = 15000;
  const total = subtotal + ongkir;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, ...formData, total_price: total }),
      });
      
      if (res.ok) {
         const data = await res.json();
         // Remove checked out items from localStorage cart
         const cartKey = 'jagoan-kue-cart';
         const existingCartStr = localStorage.getItem(cartKey);
         if (existingCartStr) {
           let cart = JSON.parse(existingCartStr);
           const checkoutIds = items.map(i => i.product.id);
           cart = cart.filter((item: any) => !checkoutIds.includes(item.productId));
           localStorage.setItem(cartKey, JSON.stringify(cart));
           window.dispatchEvent(new Event('cartUpdated'));
         }
         
         router.push(`/orders/${data.order.id}/payment`);
      } else {
        const errorData = await res.json();
        alert(`Gagal membuat pesanan: ${errorData.error || 'Terjadi kesalahan'}`);
      }
    } catch (error) {
      console.error(error);
      alert('Gagal membuat pesanan');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
      {/* KIRI: FORM */}
      <div>
        {/* 1. Produk */}
        <div className="bg-white rounded-2xl border border-cream-dark p-6 mb-4 shadow-sm">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-7 h-7 rounded-full bg-pink text-white flex items-center justify-center font-bold text-sm">1</div>
            <span className="font-bold text-brown-dark text-base">Produk yang Dipesan</span>
          </div>

          {items.map((item, index) => (
            <div key={item.product.id} className="flex items-center gap-4 bg-cream rounded-xl p-3 mb-4">
              <Image 
                src={item.product.image ? item.product.image : 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=200&q=80'}
                alt={item.product.name}
                width={64} height={64}
                className="rounded-lg object-cover"
                unoptimized
              />
              <div className="flex-1">
                <h4 className="font-bold text-brown-dark text-sm mb-1">{item.product.name}</h4>
                <p className="font-bold text-brown-dark text-sm">Rp{(item.product.price * item.quantity).toLocaleString('id-ID')}</p>
              </div>
              <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                <button type="button" onClick={() => handleQtyChange(index, -1)} className="px-2.5 py-1 font-bold text-brown-dark hover:bg-white">&minus;</button>
                <input 
                  type="number" 
                  value={item.quantity} 
                  readOnly
                  className="w-8 text-center text-sm font-semibold outline-none border-x border-gray-300 bg-white" 
                />
                <button type="button" onClick={() => handleQtyChange(index, 1)} className="px-2.5 py-1 font-bold text-brown-dark hover:bg-white">+</button>
              </div>
            </div>
          ))}

          <label className="block text-sm font-medium text-brown-dark mb-1.5 mt-5">Catatan Khusus</label>
          <textarea 
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            rows={3} 
            className="w-full bg-brown-dark text-white rounded-lg p-3 text-sm placeholder:text-white/50 outline-none resize-none"
            placeholder="Cth: Kurangi gula, tambahkan banyak buah dll."
          />
        </div>

        {/* 2. Data Pemesan */}
        <div className="bg-white rounded-2xl border border-cream-dark p-6 mb-4 shadow-sm">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-7 h-7 rounded-full bg-pink text-white flex items-center justify-center font-bold text-sm">2</div>
            <span className="font-bold text-brown-dark text-base">Data Pemesan</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div>
              <label className="block text-sm font-medium text-brown-dark mb-1.5">Nama Lengkap</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full bg-brown-dark text-white rounded-lg p-3 text-sm placeholder:text-white/50 outline-none" placeholder="Cth: Muhammad Zidane" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brown-dark mb-1.5">No. Telepon</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className="w-full bg-brown-dark text-white rounded-lg p-3 text-sm placeholder:text-white/50 outline-none" placeholder="Cth: 08123456789" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-brown-dark mb-1.5">Alamat Lengkap</label>
            <textarea name="shipping_address" value={formData.shipping_address} onChange={handleInputChange} required rows={3} className="w-full bg-brown-dark text-white rounded-lg p-3 text-sm placeholder:text-white/50 outline-none resize-none" placeholder="Jl.imam bonjol ....." />
          </div>
        </div>

        {/* 3. Tanggal & Waktu */}
        <div className="bg-white rounded-2xl border border-cream-dark p-6 mb-4 shadow-sm">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-7 h-7 rounded-full bg-pink text-white flex items-center justify-center font-bold text-sm">3</div>
            <span className="font-bold text-brown-dark text-base">Tanggal & Waktu Pengiriman</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-sm font-medium text-brown-dark mb-1.5">Tanggal Pengiriman</label>
              <input type="date" name="delivery_date" value={formData.delivery_date} onChange={handleInputChange} required className="w-full bg-brown-dark text-white rounded-lg p-3 text-sm outline-none [color-scheme:dark]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brown-dark mb-1.5">Waktu Pengiriman</label>
              <input type="time" name="delivery_time" value={formData.delivery_time} onChange={handleInputChange} required className="w-full bg-brown-dark text-white rounded-lg p-3 text-sm outline-none [color-scheme:dark]" />
            </div>
          </div>
          <div className="bg-cream-dark rounded-lg p-3 text-xs text-brown-mid leading-relaxed">
            Pemesanan minimal H-2 sebelum tanggal pengiriman. Untuk pesanan mendadak, hubungi kami via WhatsApp terlebih dahulu.
          </div>
        </div>

        {/* 4. Metode Pembayaran */}
        <div className="bg-white rounded-2xl border border-cream-dark p-6 mb-4 shadow-sm">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-7 h-7 rounded-full bg-pink text-white flex items-center justify-center font-bold text-sm">4</div>
            <span className="font-bold text-brown-dark text-base">Metode Pembayaran</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { id: 'bca', label: 'Transfer BCA', desc: 'Konfirmasi otomatis dalam 5 menit', bg: '#006CB0', logo: 'BCA' },
              { id: 'bni', label: 'Transfer BNI', desc: 'Konfirmasi otomatis dalam 5 menit', bg: '#F26522', logo: 'BNI' },
              { id: 'gopay', label: 'GoPay', desc: 'Bayar langsung via e-wallet', bg: '#00B14F', logo: 'go-pay' },
              { id: 'qris', label: 'QRIS', desc: 'Scan QR dari semua aplikasi', bg: '#7B3FE4', logo: 'QRIS' },
              { id: 'cod', label: 'COD', desc: 'Bayar di tempat (khusus wilayah payakumbuh)', bg: '#6B7280', logo: 'COD' },
            ].map(method => (
              <label key={method.id} className={`flex items-center gap-3 border-[1.5px] rounded-xl p-3 cursor-pointer transition ${formData.payment_method === method.id ? 'border-brown-dark bg-cream-dark' : 'border-[#D1C0B8] hover:bg-cream'}`}>
                <input 
                  type="radio" 
                  name="payment_method" 
                  value={method.id} 
                  checked={formData.payment_method === method.id} 
                  onChange={handleInputChange} 
                  className="accent-brown-dark" 
                />
                <div className="w-9 h-9 rounded text-white text-[10px] font-extrabold flex items-center justify-center shrink-0" style={{ backgroundColor: method.bg }}>
                  {method.logo}
                </div>
                <div>
                  <p className="text-sm font-bold text-brown-dark leading-tight">{method.label}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">{method.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* KANAN: RINGKASAN */}
      <div className="bg-white rounded-2xl border border-cream-dark p-6 sticky top-[90px] shadow-sm">
        <p className="text-base font-bold text-brown-dark mb-5">Ringkasan Pesanan</p>
        
        <div className="mb-4">
          {items.map(item => (
            <div key={item.product.id} className="flex items-center gap-3 pb-4 mb-4 border-b border-cream-dark">
              <Image 
                src={item.product.image ? item.product.image : 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=200&q=80'}
                alt={item.product.name}
                width={52} height={52}
                className="rounded-lg object-cover"
                unoptimized
              />
              <div className="flex-1">
                <p className="text-sm font-semibold text-brown-dark">{item.product.name}</p>
                <p className="text-xs text-gray-500">{item.quantity}x</p>
              </div>
              <span className="text-sm font-bold text-brown-dark">Rp{(item.product.price * item.quantity).toLocaleString('id-ID')}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 text-sm mb-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Subtotal</span>
            <span className="font-semibold text-brown-dark">Rp{subtotal.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Ongkir</span>
            <span className="font-semibold text-brown-dark">Rp{ongkir.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Diskon</span>
            <span className="font-semibold text-pink">-Rp0</span>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <input type="text" placeholder="Kode Promo..." className="flex-1 border-[1.5px] border-[#D1C0B8] rounded-lg px-3 py-2 text-sm outline-none focus:border-brown-dark" />
          <button type="button" className="border-[1.5px] border-[#D1C0B8] rounded-lg px-4 py-2 text-sm font-semibold hover:bg-cream-dark transition">Pakai</button>
        </div>

        <div className="flex justify-between items-center py-3 border-t-[1.5px] border-cream-dark mb-4">
          <span className="text-sm font-bold text-brown-dark">Total Pembayaran</span>
          <span className="text-base font-bold text-pink">Rp{total.toLocaleString('id-ID')}</span>
        </div>

        <button type="submit" className="w-full bg-brown-dark text-white rounded-xl py-3.5 text-sm font-bold hover:opacity-90 transition">
          Lanjutkan Ke Pembayaran &rarr;
        </button>
      </div>
    </form>
  );
}
