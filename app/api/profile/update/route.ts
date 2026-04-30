import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { name, email, password, password_confirmation } = await request.json();

  if (!name || !email) {
    return NextResponse.json({ error: 'Nama dan email wajib diisi' }, { status: 400 });
  }

  const updateData: any = { name, email };

  if (password) {
    if (password.length < 8) {
      return NextResponse.json({ error: 'Password minimal 8 karakter' }, { status: 400 });
    }
    if (password !== password_confirmation) {
      return NextResponse.json({ error: 'Konfirmasi password tidak cocok' }, { status: 400 });
    }
    updateData.password = await bcrypt.hash(password, 10);
  }

  await prisma.user.update({
    where: { id: Number(session.user.id) },
    data: updateData,
  });

  return NextResponse.json({ success: true });
}
