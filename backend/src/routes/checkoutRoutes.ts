import express from 'express';
import { requireAuth } from '../middleware/authMiddleware';
import { createCheckoutSession } from '../controllers/checkoutController';
const router = express.Router();

router.post('/create-checkout-session', requireAuth, createCheckoutSession);

export default router;
