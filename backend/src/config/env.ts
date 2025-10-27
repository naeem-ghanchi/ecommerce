import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 4000;
export const JWT_SECRET = process.env.JWT_SECRET!;
export const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY!;
export const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
