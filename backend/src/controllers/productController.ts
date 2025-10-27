import { prisma } from '../db/client';
import { Request, Response } from 'express';

export const getProducts = async (_req: Request, res: Response) => {
  const products = await prisma.product.findMany();
  res.json(products.map(p => ({ ...p, price: p.priceCents / 100 })));
};

export const getProductById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json({ ...product, price: product.priceCents / 100 });
};
