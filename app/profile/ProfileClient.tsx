'use client';

import { useState } from 'react';

export default function ProfileClient({ user }: { user: { id: number; name: string; email: string; created_at: string } }) {
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm font-bold text-pink">Data Pribadi</p>
        <button onClick={() => setEditing(!editing)} className="flex items-center gap-1.5 bg-cream border border-gray-200 rounded-lg px-4 py-2 text-sm font-semibold text-[#5C3D2E] hover:bg-gray-100 transition">
          {editing ? '✕ Tutup' : '✏ Edit'}
        </button>
      </div>

      {message && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3 mb-4 font-semibold">
          ✅ {message}
        </div>
      )}

      {/* View Mode */}
      {!editing && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div><p className="text-xs text-gray-500 mb-1">Nama Lengkap</p><p className="text-sm font-bold">{user.name}</p></div>
          <div><p className="text-xs text-gray-500 mb-1">Email</p><p className="text-sm font-bold">{user.email}</p></div>
          <div><p className="text-xs text-gray-500 mb-1">Bergabung Sejak</p><p className="text-sm font-bold">{new Date(user.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
        </div>
      )}

      {/* Edit Mode */}
      {editing && (
        <form
          action={async (formData: FormData) => {
            const res = await fetch('/api/profile/update', {
              method: 'POST',
              body: JSON.stringify({
                name: formData.get('name'),
                email: formData.get('email'),
                password: formData.get('password') || undefined,
                password_confirmation: formData.get('password_confirmation') || undefined,
              }),
              headers: { 'Content-Type': 'application/json' },
            });
            if (res.ok) {
              setMessage('Profil berhasil diperbarui!');
              setEditing(false);
              setTimeout(() => setMessage(''), 4000);
            }
          }}
          className="mt-6 pt-6 border-t border-gray-100"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Nama Lengkap</label>
              <input type="text" name="name" defaultValue={user.name} required className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-cream outline-none focus:border-pink transition" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Email</label>
              <input type="email" name="email" defaultValue={user.email} required className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-cream outline-none focus:border-pink transition" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Password Baru (opsional)</label>
              <input type="password" name="password" placeholder="Kosongkan jika tidak ingin ubah" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-cream outline-none focus:border-pink transition" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Konfirmasi Password</label>
              <input type="password" name="password_confirmation" placeholder="Ulangi password baru" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-cream outline-none focus:border-pink transition" />
            </div>
          </div>
          <div className="flex gap-2.5">
            <button type="submit" className="bg-brown-dark text-white rounded-lg px-6 py-2.5 text-sm font-semibold hover:opacity-85 transition">💾 Simpan Perubahan</button>
            <button type="button" onClick={() => setEditing(false)} className="border border-gray-200 rounded-lg px-6 py-2.5 text-sm font-semibold hover:bg-cream transition">Batal</button>
          </div>
        </form>
      )}
    </div>
  );
}
