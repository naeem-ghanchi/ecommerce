import { useEffect, useState, useContext } from 'react';
import API from '../api/client';
import ProductCard, { type productType } from '../components/ProductCard';
import { CartContext } from '../state/CartContext';

export default function Home() {
  const [products, setProducts] = useState<productType[]>([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    API.get('/api/products').then(r => setProducts(r.data)).catch(() => setProducts([]));
  }, []);

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <p className="text-gray-600">Browse our catalog — responsive grid & simple checkout flow.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(p => (
          <ProductCard key={p.id} product={p} onAdd={() => addToCart(p.id, 1)} />
        ))}
      </div>
    </div>
  );
}
