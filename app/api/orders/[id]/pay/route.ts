import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const resolvedParams = await params;
    const orderId = parseInt(resolvedParams.id);
    if (isNaN(orderId)) return NextResponse.json({ error: 'Invalid order ID' }, { status: 400 });

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { payments: true }
    });

    if (!order || order.user_id !== user.id) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    // In a real application, you would upload the file to S3/Cloudinary here.
    // We are simulating the upload by directly updating the payment status.

    await prisma.$transaction([
      prisma.payment.updateMany({
        where: { order_id: orderId },
        data: { 
          status: 'paid',
          proof_image: 'simulated-proof.jpg', // Mocked image URL
          paid_at: new Date()
        }
      }),
      prisma.order.update({
        where: { id: orderId },
        data: { status: 'processing' } // Update order status to processing
      })
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Payment upload error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
