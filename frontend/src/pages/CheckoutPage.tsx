import { useState } from 'react';
import API from '../api/client';
import { AxiosError } from 'axios';

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false);
  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await API.post('/api/checkout/create-checkout-session');
      if (res.data?.url) window.location.href = res.data.url;
      else alert('Checkout failed');
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        alert(err?.response?.data?.message || 'Checkout error');
      } else {
        alert('Unexpected error occurred');
      }
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <div className="p-6 bg-white rounded shadow-sm">
        <p className="text-gray-700">You will be redirected to Stripe to complete payment.</p>
        <div className="mt-6">
          <button className="btn bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleCheckout} disabled={loading}>{loading ? 'Redirecting...' : 'Pay with Card'}</button>
        </div>
      </div>
    </div>
  );
}
