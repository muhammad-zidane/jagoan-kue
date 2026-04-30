import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items } = body; // Array of { productId, quantity, note }
    
    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ items: [] });
    }

    const productIds = items.map((item: any) => parseInt(item.productId)).filter(id => !isNaN(id));

    const products = await prisma.product.findMany({
      where: {
        id: { in: productIds }
      }
    });

    const fullItems = items.map((item: any) => {
      const product = products.find(p => p.id === parseInt(item.productId));
      if (!product) return null;
      return {
        product,
        quantity: item.quantity,
        note: item.note || ''
      };
    }).filter(Boolean);

    return NextResponse.json({ items: fullItems });
  } catch (error) {
    console.error('Error fetching cart details:', error);
    return NextResponse.json({ error: 'Failed to fetch cart details' }, { status: 500 });
  }
}
