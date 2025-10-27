import { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/client';
import { CartContext } from '../state/CartContext';
import type { productType } from '../components/ProductCard';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<productType | null>(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    if (!id) return;
    API.get(`/api/products/${id}`).then(r => setProduct(r.data)).catch(() => setProduct(null));
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <img src={product.imageUrl ?? `https://picsum.photos/seed/${product.id}/800/600`} alt={product.title} className="w-full rounded" />
      </div>
      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="mt-4 text-gray-700">{product.description}</p>
        <div className="mt-4 text-2xl font-bold">${(product.price ?? (product.priceCents/100)).toFixed(2)}</div>
        <div className="mt-6 flex gap-3">
          <button className="btn" onClick={() => addToCart(product.id, 1)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
