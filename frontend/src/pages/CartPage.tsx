import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../state/CartContext';

export default function CartPage() {
  const { items, removeItem } = useContext(CartContext);

  const subtotal = items.reduce((s, it) => s + it.quantity * (it.priceAtAddCents ?? it.product.priceCents), 0);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {items.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/" className="mt-4 inline-block btn bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Continue shopping</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {items.map(it => (
              <div key={it.id} className="flex bg-white p-4 rounded shadow-sm items-center gap-4">
                <img src={it.product.imageUrl ?? `https://picsum.photos/seed/${it.product.id}/200/150`} alt={it.product.title} className="w-28 h-20 object-cover rounded" />
                <div className="flex-1">
                  <div className="font-semibold">{it.product.title}</div>
                  <div className="text-sm text-gray-600">Qty: {it.quantity}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold">${((it.priceAtAddCents ?? it.product.priceCents)/100 * it.quantity).toFixed(2)}</div>
                  <button className="mt-2 text-sm text-red-600" onClick={() => removeItem(it.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-4 rounded shadow-sm">
            <div className="font-semibold">Order Summary</div>
            <div className="mt-4 flex justify-between"><span>Subtotal</span><span>${(subtotal/100).toFixed(2)}</span></div>
            <div className="mt-6">
              <Link to="/checkout" className="btn w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Proceed to Checkout</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
