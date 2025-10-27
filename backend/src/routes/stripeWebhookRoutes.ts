import express from 'express';
import Stripe from 'stripe';
import { prisma } from '../db/client';
import { STRIPE_SECRET_KEY } from '../config/env';
import bodyParser from 'body-parser';

const stripe = new Stripe(STRIPE_SECRET_KEY, { apiVersion: '2022-11-15' });
const router = express.Router();

// Stripe needs raw body for signature verification
router.post('/webhook', bodyParser.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig!, endpointSecret!);
  } catch (err: any) {
    console.error('Webhook signature verification failed', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle checkout session completed
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const paymentId = session.id;

    try {
      const order = await prisma.order.findFirst({
        where: { stripePaymentId: paymentId },
      });

      if (order) {
        await prisma.order.update({
          where: { id: order.id },
          data: { status: 'paid' },
        });

        // Clear user's cart
        await prisma.cartItem.deleteMany({
          where: { cart: { userId: order.userId } },
        });

        console.log(`Order #${order.id} marked as paid and cart cleared`);
      }
    } catch (err) {
      console.error('Error updating order/cart after payment:', err);
    }
  }

  res.json({ received: true });
});

export default router;
