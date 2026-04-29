'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { v2 as cloudinary } from 'cloudinary';

// Cloudinary config is automatically picked up from CLOUDINARY_URL environment variable

export async function createProduct(formData: FormData) {
  const name = formData.get('name') as string;
  const category_id = parseInt(formData.get('category_id') as string);
  const price = parseFloat(formData.get('price') as string);
  const stock = parseInt(formData.get('stock') as string);
  const description = formData.get('description') as string;
  const is_available = formData.get('is_available') === 'on';
  const file = formData.get('image') as File | null;

  let imageFilename = null;

  if (file && file.size > 0) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // Upload to Cloudinary using a stream
    imageFilename = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'jagoan-kue' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result?.secure_url || '');
        }
      ).end(buffer);
    }) as string;
  }

  // Generate slug
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();

  try {
    await prisma.product.create({
      data: {
        name,
        slug,
        category_id,
        price,
        stock,
        description,
        is_available,
        image: imageFilename,
      }
    });
  } catch (error) {
    console.error("Failed to create product", error);
    // In a real app we'd return an error state
  }

  revalidatePath('/admin/products');
  redirect('/admin/products');
}

export async function updateProduct(id: number, formData: FormData) {
  const name = formData.get('name') as string;
  const category_id = parseInt(formData.get('category_id') as string);
  const price = parseFloat(formData.get('price') as string);
  const stock = parseInt(formData.get('stock') as string);
  const description = formData.get('description') as string;
  const is_available = formData.get('is_available') === 'on';
  const file = formData.get('image') as File | null;

  let imageFilename = undefined;

  if (file && file.size > 0) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    imageFilename = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'jagoan-kue' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result?.secure_url || '');
        }
      ).end(buffer);
    }) as string;
  }

  // Update slug if name changes? For simplicity, we just keep the old slug or regenerate.
  // Let's not update slug to avoid breaking existing links.

  try {
    const dataToUpdate: any = {
      name,
      category_id,
      price,
      stock,
      description,
      is_available,
    };

    if (imageFilename) {
      dataToUpdate.image = imageFilename;
    }

    await prisma.product.update({
      where: { id },
      data: dataToUpdate
    });
  } catch (error) {
    console.error("Failed to update product", error);
  }

  revalidatePath('/admin/products');
  redirect('/admin/products');
}
