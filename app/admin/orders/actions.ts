'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function updateOrderStatus(formData: FormData) {
  const orderId = parseInt(formData.get('orderId') as string);
  const status = formData.get('status') as string;

  if (isNaN(orderId) || !status) return;

  try {
    await prisma.order.update({
      where: { id: orderId },
      data: { status }
    });
  } catch (error) {
    console.error("Failed to update order status", error);
  }

  revalidatePath('/admin/orders');
}
