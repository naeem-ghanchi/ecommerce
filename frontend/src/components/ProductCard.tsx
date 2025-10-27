import { Link } from 'react-router-dom';

export type productType = {
  createdAt: string;
  description: string;
  id: number;
  imageUrl: string;
  price: number;
  priceCents: number;
  title: string;
}

type Props = {
  product: productType;
  onAdd?: () => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  console.log('product::', product);
  
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col">
      <Link to={`/product/${product.id}`} className="block">
        <img src={product.imageUrl ?? product.imageUrl ?? `https://picsum.photos/seed/${product.id}/400/300`} alt={product.title} className="w-full h-48 object-cover" />
      </Link>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold">{product.title}</h3>
        <p className="mt-2 text-sm text-gray-600 flex-1">{product.description?.slice(0, 80)}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-lg font-bold">${((product.price ?? (product.priceCents/100)) || 0).toFixed(2)}</div>
          <button onClick={onAdd} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Add to cart</button>
        </div>
      </div>
    </div>
  );
}
