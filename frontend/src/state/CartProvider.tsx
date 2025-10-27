import React, { useEffect, useState, useContext } from 'react';
import API from '../api/client';
import { CartContext, type CartItem } from './CartContext';
import { AuthContext } from './AuthContext';
import { useNavigate } from 'react-router-dom';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const reload = async () => {
    if (!user) return setItems([]);
    try {
      const res = await API.get('/api/cart');
      if (res.data?.items) setItems(res.data.items);
    } catch {
      setItems([]);
    }
  };

  useEffect(() => {
    reload();
  }, [user]);

  const addToCart = async (productId: number, qty = 1) => {
    if (!user) {
      navigate('/login');
      return;
    }

    await API.post('/api/cart/items', { productId, quantity: qty });
    await reload();
  };

  const removeItem = async (id: number) => {
    await API.delete(`/api/cart/items/${id}`);
    await reload();
  };

  return (
    <CartContext.Provider value={{ items, reload, addToCart, removeItem }}>
      {children}
    </CartContext.Provider>
  );
};
