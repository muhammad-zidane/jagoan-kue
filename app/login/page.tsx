'use client';

import { useActionState, Suspense } from 'react';
import { authenticate } from './actions';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);
  const searchParams = useSearchParams();
  const registered = searchParams.get('registered');

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-[#3D1A0A] via-[#7B2D3E] to-[#D4607A] py-12">
      <div className="bg-[#FFFDF4] rounded-xl border-[1.5px] border-[#2C1810] shadow-[0_8px_32px_rgba(0,0,0,0.35)] w-full max-w-[340px] px-10 pt-9 pb-10">
        <h1 className="font-display text-[32px] font-normal text-[#3D1A0A] text-center pb-3 border-b-[1.5px] border-[#D4607A] mb-8">
          Login
        </h1>

        {errorMessage && (
          <div className="bg-[#FEE2E2] border border-[#FECACA] rounded-lg px-3.5 py-2.5 text-[12px] text-[#B91C1C] mb-4">
            {errorMessage}
          </div>
        )}

        {registered && !errorMessage && (
          <div className="bg-[#DCFCE7] border border-[#A7F3D0] rounded-lg px-3.5 py-2.5 text-[12px] text-[#065F46] mb-4">
            Pendaftaran berhasil. Silakan login.
          </div>
        )}

        <form action={formAction}>
          <div className="mb-3">
            <label className="block text-[12px] text-[#5C3D2E] mb-1" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              autoFocus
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
              autoComplete="current-password"
              className="w-full bg-[#E8D9B8] border-none rounded-[10px] px-[14px] py-[10px] text-[14px] text-[#3D1A0A] outline-none shadow-[0_3px_8px_rgba(0,0,0,0.15)] transition-shadow duration-200 focus:shadow-[0_3px_12px_rgba(212,96,122,0.35)]"
            />
          </div>

          <div className="text-right mt-1.5 mb-8">
            <Link href="#" className="text-[11px] text-[#5C3D2E] hover:underline">
              Lupa Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-[#3D1A0A] text-[#E8D9B8] border-none rounded-[10px] p-[10px] text-[15px] cursor-pointer transition-opacity duration-200 hover:opacity-85 mb-2.5 disabled:opacity-50"
          >
            {isPending ? 'Memproses...' : 'Login'}
          </button>

          <p className="text-center text-[14px] text-[#3D1A0A]">
            <Link href="/register" className="text-[#3D1A0A] hover:underline">
              Daftar Akun
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
