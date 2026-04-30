'use server';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { prisma } from '@/lib/prisma';

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    const email = formData.get('email') as string;
    
    let redirectTo = '/products';
    
    if (email) {
      const user = await prisma.user.findUnique({ where: { email } });
      if (user?.role === 'admin') {
        redirectTo = '/admin';
      }
    }

    await signIn('credentials', {
      email,
      password: formData.get('password'),
      redirectTo,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Email atau password salah.';
        default:
          return 'Terjadi kesalahan saat login.';
      }
    }
    // Rethrow to allow Next.js redirect
    throw error;
  }
}
