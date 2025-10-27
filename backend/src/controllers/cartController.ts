import { prisma } from '../db/client';
import { AuthRequest } from '../middleware/authMiddleware';
import { Response } from 'express';

export const getCart = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.id;
  const cart = await prisma.cart.findFirst({
    where: { userId },
    include: { items: { include: { product: true } } }
  });
  if (!cart) return res.json({ items: [] });
  res.json(cart);
};

export const addItem = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.id;
  const { productId, quantity } = req.body;

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const cart = await prisma.cart.upsert({
    where: { userId },
    update: {},
    create: { userId }
  });

  const existing = await prisma.cartItem.findFirst({ where: { cartId: cart.id, productId } });

  if (existing) {
    await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: existing.quantity + quantity }
    });
  } else {
    await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId,
        quantity,
        priceAtAddCents: product.priceCents
      }
    });
  }

  res.json({ success: true });
};

export const removeItem = async (req: AuthRequest, res: Response) => {
  const itemId = Number(req.params.id);
  await prisma.cartItem.delete({ where: { id: itemId } });
  res.json({ success: true });
};
