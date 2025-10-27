import express from 'express';
import { requireAuth } from '../middleware/authMiddleware';
import { getCart, addItem, removeItem } from '../controllers/cartController';
const router = express.Router();

router.use(requireAuth);
router.get('/', getCart);
router.post('/items', addItem);
router.delete('/items/:id', removeItem);

export default router;
