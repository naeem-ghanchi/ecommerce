import express from 'express';
import cors from 'cors';
import { PORT } from './config/env';
import authRoutes from './routes/authRoutes';
import productRoutes from './routes/productRoutes';
import cartRoutes from './routes/cartRoutes';
import checkoutRoutes from './routes/checkoutRoutes';
import stripeWebhookRoutes from './routes/stripeWebhookRoutes';

const app = express();
app.use(cors());
app.use('/api/stripe', stripeWebhookRoutes);
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/checkout', checkoutRoutes);
app.get('/health', (_req, res) => res.json({ status: 'ok' }));


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
