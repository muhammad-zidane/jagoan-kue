'use client';

import { useActionState } from 'react';
import { registerUser } from './actions';
import Link from 'next/link';

export default function RegisterPage() {
  const [errorMessage, formAction, isPending] = useActionState(registerUser, undefined);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-[#3D1A0A] via-[#7B2D3E] to-[#D4607A] py-12">
      <div className="bg-[#FFFDF4] rounded-xl border-[1.5px] border-[#2C1810] shadow-[0_8px_32px_rgba(0,0,0,0.35)] w-full max-w-[340px] px-10 pt-9 pb-10">
        <h1 className="font-display text-[32px] font-normal text-[#3D1A0A] text-center pb-3 border-b-[1.5px] border-[#D4607A] mb-7">
          Daftar
        </h1>

        {errorMessage && (
          <div className="bg-[#FEE2E2] border border-[#FECACA] rounded-lg px-3.5 py-2.5 text-[12px] text-[#B91C1C] mb-4">
            {errorMessage}
          </div>
        )}

        <form action={formAction}>
          <div className="mb-3">
            <label className="block text-[12px] text-[#5C3D2E] mb-1" htmlFor="name">
              Nama
            </label>
            <input
              id="name"
              type="text"
              name="name"
              required
              autoFocus
              autoComplete="name"
              className="w-full bg-[#E8D9B8] border-none rounded-[10px] px-[14px] py-[10px] text-[14px] text-[#3D1A0A] outline-none shadow-[0_3px_8px_rgba(0,0,0,0.15)] transition-shadow duration-200 focus:shadow-[0_3px_12px_rgba(212,96,122,0.35)]"
            />
          </div>

          <div className="mb-3">
            <label className="block text-[12px] text-[#5C3D2E] mb-1" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              autoComplete="username"
              className="w-full bg-[#E8D9B8] border-none rounded-[10px] px-[14px] py-[10px] text-[14px] text-[#3D1A0A] outline-none shadow-[0_3px_8px_rgba(0,0,0,0.15)] transition-shadow duration-200 focus:shadow-[0_3px_12px_rgba(212,96,122,0.35)]"
            />
          </div>

          <div className="mb-3">
            <label className="block text-[12px] text-[#5C3D2E] mb-1" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              required
              autoComplete="new-password"
              className="w-full bg-[#E8D9B8] border-none rounded-[10px] px-[14px] py-[10px] text-[14px] text-[#3D1A0A] outline-none shadow-[0_3px_8px_rgba(0,0,0,0.15)] transition-shadow duration-200 focus:shadow-[0_3px_12px_rgba(212,96,122,0.35)]"
            />
          </div>

          <div className="mb-3">
            <label className="block text-[12px] text-[#5C3D2E] mb-1" htmlFor="password_confirmation">
              Konfirmasi Password
            </label>
            <input
              id="password_confirmation"
              type="password"
              name="password_confirmation"
              required
              autoComplete="new-password"
              className="w-full bg-[#E8D9B8] border-none rounded-[10px] px-[14px] py-[10px] text-[14px] text-[#3D1A0A] outline-none shadow-[0_3px_8px_rgba(0,0,0,0.15)] transition-shadow duration-200 focus:shadow-[0_3px_12px_rgba(212,96,122,0.35)]"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-[#3D1A0A] text-[#E8D9B8] border-none rounded-[10px] p-[10px] text-[15px] cursor-pointer transition-opacity duration-200 hover:opacity-85 mt-5 mb-2.5 disabled:opacity-50"
          >
            {isPending ? 'Memproses...' : 'Daftar'}
          </button>

          <p className="text-center text-[14px] text-[#3D1A0A]">
            <Link href="/login" className="text-[#3D1A0A] hover:underline">
              Login Akun
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
