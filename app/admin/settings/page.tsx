import { auth } from '@/auth';

export default async function AdminSettingsPage() {
  const session = await auth();

  return (
    <form className="max-w-3xl space-y-6">
      {/* Profil Admin */}
      <div className="bg-white rounded-2xl border border-cream-dark p-7">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-cream">
          <div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-xl">👤</div>
          <div><h2 className="text-base font-bold text-brown-dark">Profil Admin</h2><p className="text-xs text-gray-500">Perbarui informasi akun admin</p></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-brown-dark mb-1.5 block">Nama Lengkap <span className="text-pink">*</span></label>
            <input type="text" name="name" defaultValue={session?.user?.name || ''} required className="w-full px-3.5 py-2.5 border border-cream-dark rounded-xl text-sm bg-white outline-none focus:border-pink transition" />
          </div>
          <div>
            <label className="text-sm font-semibold text-brown-dark mb-1.5 block">Email <span className="text-pink">*</span></label>
            <input type="email" name="email" defaultValue={session?.user?.email || ''} required className="w-full px-3.5 py-2.5 border border-cream-dark rounded-xl text-sm bg-white outline-none focus:border-pink transition" />
          </div>
        </div>
      </div>

      {/* Ganti Password */}
      <div className="bg-white rounded-2xl border border-cream-dark p-7">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-cream">
          <div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-xl">🔒</div>
          <div><h2 className="text-base font-bold text-brown-dark">Ganti Password</h2><p className="text-xs text-gray-500">Kosongkan jika tidak ingin mengubah password</p></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-brown-dark mb-1.5 block">Password Baru</label>
            <input type="password" name="password" placeholder="Minimal 8 karakter" className="w-full px-3.5 py-2.5 border border-cream-dark rounded-xl text-sm bg-white outline-none focus:border-pink transition" />
          </div>
          <div>
            <label className="text-sm font-semibold text-brown-dark mb-1.5 block">Konfirmasi Password</label>
            <input type="password" name="password_confirmation" placeholder="Ulangi password baru" className="w-full px-3.5 py-2.5 border border-cream-dark rounded-xl text-sm bg-white outline-none focus:border-pink transition" />
          </div>
        </div>
        <p className="text-[11px] text-gray-500 mt-3">⚠️ Password harus minimal 8 karakter</p>
      </div>

      {/* Info Toko */}
      <div className="bg-white rounded-2xl border border-cream-dark p-7">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-cream">
          <div className="w-11 h-11 rounded-xl bg-pink/10 flex items-center justify-center text-xl">🏪</div>
          <div><h2 className="text-base font-bold text-brown-dark">Informasi Toko</h2><p className="text-xs text-gray-500">Detail informasi toko</p></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3.5 bg-cream rounded-xl"><p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">Nama Toko</p><p className="text-sm font-semibold mt-1">Jagoan Kue</p></div>
          <div className="p-3.5 bg-cream rounded-xl"><p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">Telepon</p><p className="text-sm font-semibold mt-1">0822-8320-3385</p></div>
          <div className="p-3.5 bg-cream rounded-xl"><p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">Email</p><p className="text-sm font-semibold mt-1">muhammadzidane253@gmail.com</p></div>
          <div className="p-3.5 bg-cream rounded-xl"><p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">Alamat</p><p className="text-sm font-semibold mt-1">Payakumbuh, Sumatera Barat</p></div>
        </div>
      </div>

      <div className="flex justify-end">
        <button type="submit" className="bg-pink text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-pink/25 hover:bg-[#D64A6C] hover:-translate-y-0.5 transition-all">💾 Simpan Pengaturan</button>
      </div>
    </form>
  );
}
