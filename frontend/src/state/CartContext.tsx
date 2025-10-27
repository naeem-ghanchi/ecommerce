import { createContext } from 'react';

export type CartItem = {
  id: number;
  productId: number;
  product: { id: number; title: string; imageUrl?: string; priceCents: number };
  quantity: number;
  priceAtAddCents: number;
};

export const CartContext = createContext({
  items: [] as CartItem[],
  reload: async () => {},
  addToCart: async (_productId: number, _qty?: number) => {},
  removeItem: async (_id: number) => {}
});
