'use server';

import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';

export async function registerUser(prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const passwordConfirmation = formData.get('password_confirmation') as string;

  if (!name || !email || !password || !passwordConfirmation) {
    return 'Semua kolom wajib diisi.';
  }

  if (password !== passwordConfirmation) {
    return 'Konfirmasi password tidak cocok.';
  }

  if (password.length < 8) {
    return 'Password minimal 8 karakter.';
  }

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return 'Email sudah terdaftar.';
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'user', // Default role
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    return 'Terjadi kesalahan saat mendaftar. Silakan coba lagi.';
  }

  // Redirect to login page on success
  redirect('/login?registered=true');
}
