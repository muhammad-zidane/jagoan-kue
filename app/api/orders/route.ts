import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const body = await req.json();
    const { items, name, phone, shipping_address, delivery_date, delivery_time, payment_method, notes, total_price } = body;

    // Generate unique order code
    const order_code = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Format shipping address with contact details and delivery schedule
    const formattedAddress = `${shipping_address}\n\nPenerima: ${name} (${phone})\nJadwal Kirim: ${delivery_date} ${delivery_time}`;

    const order = await prisma.order.create({
      data: {
        user_id: user.id,
        order_code,
        status: 'pending',
        shipping_address: formattedAddress,
        total_price,
        notes,
        order_items: {
          create: items.map((item: any) => ({
            product_id: item.product.id,
            quantity: item.quantity,
            price: item.product.price,
          }))
        },
        payments: {
          create: [{
            payment_method,
            status: 'unpaid',
            amount: total_price
          }]
        }
      }
    });

    return NextResponse.json({ order });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
