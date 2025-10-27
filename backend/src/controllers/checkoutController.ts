import Stripe from 'stripe';
import { prisma } from '../db/client';
import { STRIPE_SECRET_KEY, CLIENT_URL } from '../config/env';
import { AuthRequest } from '../middleware/authMiddleware';
import { Response } from 'express';

const stripe = new Stripe(STRIPE_SECRET_KEY, { apiVersion: '2022-11-15' });

export const createCheckoutSession = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.id;
  const cart = await prisma.cart.findFirst({
    where: { userId },
    include: { items: { include: { product: true } } }
  });

  if (!cart || !cart.items.length) return res.status(400).json({ message: 'Cart empty' });

  const lineItems = cart.items.map(it => ({
    price_data: {
      currency: 'usd',
      product_data: { name: it.product.title },
      unit_amount: it.priceAtAddCents
    },
    quantity: it.quantity
  }));
  
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: lineItems,
    success_url: `${CLIENT_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${CLIENT_URL}/cart`,
    shipping_address_collection: { allowed_countries: ['US', 'IN'] }
  });

  await prisma.order.create({
    data: {
      userId,
      totalCents: cart.items.reduce((s, i) => s + i.priceAtAddCents * i.quantity, 0),
      stripePaymentId: session.id
    }
  });

  res.json({ url: session.url });
};
