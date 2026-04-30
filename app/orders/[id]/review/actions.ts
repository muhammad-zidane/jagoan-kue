'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export async function submitReview(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const orderId = Number(formData.get('order_id'));
  const role = formData.get('role') as string || 'Pelanggan Jagoan Kue';
  const text = formData.get('text') as string;

  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || String(order.user_id) !== session.user.id || order.status !== 'completed') {
    throw new Error('Akses ditolak');
  }

  await prisma.testimonial.create({
    data: {
      name: session.user.name || 'Pelanggan',
      role,
      text,
    },
  });

  redirect('/orders');
}
