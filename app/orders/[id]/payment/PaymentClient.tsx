'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function PaymentClient({ order, user }: { order: any, user: any }) {
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours in seconds
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Basic countdown
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Disalin: ' + text);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    
    try {
      const res = await fetch(`/api/orders/${order.id}/pay`, {
        method: 'POST',
      });
      
      if (res.ok) {
        alert('Bukti pembayaran berhasil diupload!');
        router.push('/orders'); // Redirect to orders history
      } else {
        alert('Gagal mengupload bukti pembayaran');
        setIsUploading(false);
      }
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan saat mengupload bukti');
      setIsUploading(false);
    }
  };

  const transferTotal = order.total_price;
  const subtotal = order.total_price - 15000;

  const paymentMethodMap: Record<string, any> = {
    bca: { label: 'Transfer BCA', bg: '#006CB0', logo: 'BCA', desc: 'Bank Central Asia', norek: '1234 5678 9012', name: 'Jagoan Kue Official' },
    bni: { label: 'Transfer BNI', bg: '#F26522', logo: 'BNI', desc: 'Bank Negara Indonesia', norek: '0987 6543 2109', name: 'Jagoan Kue Official' },
    gopay: { label: 'GoPay', bg: '#00B14F', logo: 'GPY', desc: 'GoPay E-Wallet', norek: '0822 8320 3385', name: 'Jagoan Kue' },
    qris: { label: 'QRIS', bg: '#7B3FE4', logo: 'QRS', desc: 'Scan QRIS (Otomatis)', norek: '-', name: '-' },
    cod: { label: 'COD', bg: '#6B7280', logo: 'COD', desc: 'Bayar di Tempat', norek: '-', name: '-' },
  };

  const methodInfo = paymentMethodMap[order.payment?.payment_method || 'bca'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
      {/* KIRI */}
      <div>
        {/* TIMER */}
        <div className="bg-white rounded-2xl border border-cream-dark p-6 mb-4 shadow-sm">
          <p className="font-bold text-pink mb-4">Batas Waktu Pembayaran</p>
          <div className="bg-cream-dark rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 mb-3">
            <p className="text-sm text-brown-dark">Selesaikan pembayaran sebelum:</p>
            <div className="flex items-center gap-2">
              <div className="text-center">
                <div className="text-2xl font-extrabold text-pink tabular-nums">{String(hours).padStart(2, '0')}</div>
                <div className="text-[10px] text-gray-500">Jam</div>
              </div>
              <div className="text-xl font-extrabold text-pink mb-3">:</div>
              <div className="text-center">
                <div className="text-2xl font-extrabold text-pink tabular-nums">{String(minutes).padStart(2, '0')}</div>
                <div className="text-[10px] text-gray-500">Menit</div>
              </div>
              <div className="text-xl font-extrabold text-pink mb-3">:</div>
              <div className="text-center">
                <div className="text-2xl font-extrabold text-pink tabular-nums">{String(seconds).padStart(2, '0')}</div>
                <div className="text-[10px] text-gray-500">Detik</div>
              </div>
            </div>
          </div>
          <p className="text-xs text-pink mb-3">
            Pesanan akan otomatis dibatalkan jika tidak dibayar sebelum waktu habis.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700 leading-relaxed">
            Segera lakukan pembayaran agar pesanan kue kamu tidak hangus dan stok tetap terjamin.
          </div>
        </div>

        {/* METODE PEMBAYARAN */}
        <div className="bg-white rounded-2xl border border-cream-dark p-6 mb-4 shadow-sm">
          <p className="font-bold text-brown-dark mb-3">Metode Pembayaran: {methodInfo.label}</p>
          <div className="inline-flex items-center gap-1.5 bg-cream-dark rounded-full px-3 py-1 text-xs font-semibold text-brown-dark mb-4">
            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
            Menunggu Pembayaran
          </div>

          <div className="bg-cream-dark rounded-xl p-4 flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg text-white flex items-center justify-center font-bold text-xs" style={{ backgroundColor: methodInfo.bg }}>{methodInfo.logo}</div>
            <div>
              <p className="font-bold text-brown-dark text-sm">{methodInfo.desc}</p>
              <p className="text-xs text-gray-500">Konfirmasi otomatis dalam 5 menit setelah transfer</p>
            </div>
          </div>

          {methodInfo.norek !== '-' && (
            <>
              <div className="flex justify-between items-center py-3 border-b border-cream-dark">
                <span className="text-sm text-gray-500">Nama Rekening</span>
                <span className="text-sm font-semibold text-brown-dark">{methodInfo.name}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-cream-dark">
                <span className="text-sm text-gray-500">Nomor Rekening / Tujuan</span>
                <div className="flex items-center gap-2 text-sm font-semibold text-brown-dark">
                  {methodInfo.norek}
                  <button onClick={() => handleCopy(methodInfo.norek)} className="border-[1.5px] border-[#D1C0B8] rounded px-2 py-1 text-xs hover:bg-cream transition">Salin</button>
                </div>
              </div>
            </>
          )}

          {methodInfo.label === 'QRIS' && (
            <div className="flex justify-center py-4 border-b border-cream-dark">
              <div className="p-3 bg-white border-2 border-pink rounded-xl shadow-sm">
                <Image 
                  src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
                  alt="QRIS Code" 
                  width={200} 
                  height={200} 
                  className="rounded"
                  unoptimized
                />
                <p className="text-center text-xs font-bold text-brown-dark mt-2">Scan QRIS Ini</p>
              </div>
            </div>
          )}

          <div className="bg-pink rounded-xl p-4 flex items-center justify-between mt-4">
            <div>
              <p className="font-bold text-white text-sm">Jumlah Transfer Tepat</p>
              <p className="text-[11px] text-white/80">Transfer sesuai nominal untuk verifikasi otomatis</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold text-white">Rp {transferTotal.toLocaleString('id-ID')}</span>
              <button onClick={() => handleCopy(transferTotal.toString())} className="bg-white text-pink rounded px-2 py-1 text-xs font-bold">Salin</button>
            </div>
          </div>
        </div>

        {/* UPLOAD BUKTI */}
        <div className="bg-white rounded-2xl border border-cream-dark p-6 mb-4 shadow-sm">
          <p className="font-bold text-pink mb-3">UPLOAD BUKTI PEMBAYARAN</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept=".jpg,.jpeg,.png,.pdf" 
          />
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-[#D1C0B8] rounded-xl p-8 text-center cursor-pointer hover:border-pink hover:bg-red-50 transition mb-3"
          >
            {file ? (
              <>
                <div className="text-3xl mb-2">✅</div>
                <p className="font-bold text-brown-dark text-sm">{file.name}</p>
                <p className="text-xs text-gray-500 mt-1">File siap diupload — klik tombol kirim</p>
              </>
            ) : (
              <>
                <div className="text-3xl mb-2">📤</div>
                <p className="text-sm text-brown-dark mb-1">Seret & letakkan file di sini</p>
                <p className="text-xs text-gray-500 mb-3">atau klik untuk memilih file dari perangkat kamu</p>
                <button className="bg-pink text-white rounded-lg px-5 py-2 text-sm font-semibold">Pilih File</button>
                <p className="text-[11px] text-gray-500 mt-2">Format: JPG, PNG, PDF • Maks. ukuran 5MB</p>
              </>
            )}
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-xs text-emerald-800 leading-relaxed">
            Bukti pembayaran akan diverifikasi oleh tim kami. Proses biasanya selesai dalam 5-10 menit pada jam operasional.
          </div>
        </div>
      </div>

      {/* KANAN: RINGKASAN */}
      <div className="bg-white rounded-2xl border border-cream-dark p-6 sticky top-[90px] shadow-sm">
        <p className="text-lg font-bold text-brown-dark mb-5">Ringkasan Pesanan</p>
        
        {order.orderItems.map((item: any, idx: number) => (
          <div key={idx} className="flex items-center gap-3 pb-4 mb-4 border-b border-cream-dark">
            <Image 
              src={item.product?.image ? item.product.image : 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=200&q=80'}
              alt={item.product?.name || 'Produk'}
              width={52} height={52}
              className="rounded-lg object-cover"
              unoptimized
            />
            <div className="flex-1">
              <p className="text-sm font-semibold text-brown-dark">{item.product?.name || 'Produk'}</p>
              <p className="text-xs text-gray-500">{item.quantity}x</p>
            </div>
            <span className="text-sm font-bold text-brown-dark">Rp {(item.product?.price * item.quantity).toLocaleString('id-ID')}</span>
          </div>
        ))}

        <div className="space-y-2 mb-3 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Subtotal</span>
            <span className="font-semibold text-brown-dark">Rp {subtotal.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Ongkos Kirim</span>
            <span className="font-semibold text-brown-dark">Rp 15.000</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Diskon</span>
            <span className="font-semibold text-brown-dark">- Rp 0</span>
          </div>
        </div>

        <div className="flex justify-between items-center py-3 border-t-[1.5px] border-cream-dark mb-5 text-sm font-bold">
          <span className="text-brown-dark">Total Transfer</span>
          <span className="text-base text-brown-dark">Rp {transferTotal.toLocaleString('id-ID')}</span>
        </div>

        <div className="mb-5">
          <p className="text-xs font-bold text-gray-500 mb-1">Detail Pengiriman</p>
          <p className="text-sm text-brown-dark">{user?.name} - {order.shipping_address}</p>
        </div>

        <button 
          onClick={handleUpload}
          disabled={!file || isUploading}
          className={`w-full text-white rounded-xl py-3.5 text-sm font-bold transition ${file ? 'bg-pink hover:opacity-90' : 'bg-brown-dark'}`}
        >
          {isUploading ? '⏳ Mengupload...' : (file ? '✓ Kirim Bukti Pembayaran' : 'Menunggu Upload Bukti Bayar')}
        </button>

        <p className="text-center text-xs text-gray-500 mt-4 mb-4">
          ⓘ Butuh Bantuan? <a href="#" className="text-green-500 font-semibold">Chat Whatsapp</a>
        </p>

        <div className="bg-cream rounded-xl p-3">
          <p className="text-xs font-bold text-brown-dark mb-2">Pesanan Aman Bersama Kami</p>
          <div className="flex items-center gap-2 text-xs text-brown-dark mb-1.5"><span className="text-green-500 text-sm">✅</span> Verifikasi pembayaran otomatis</div>
          <div className="flex items-center gap-2 text-xs text-brown-dark mb-1.5"><span className="text-green-500 text-sm">✅</span> Uang kembali jika pesanan gagal</div>
          <div className="flex items-center gap-2 text-xs text-brown-dark"><span className="text-green-500 text-sm">✅</span> Data transaksi terenkripsi & aman</div>
        </div>
      </div>
    </div>
  );
}
