import { useEffect } from 'react';

export default function CheckoutSuccess() {
  useEffect(() => {
    localStorage.removeItem('cart');
  }, []);

  return (
    <div className="max-w-md mx-auto text-center mt-12">
      <h1 className="text-2xl font-bold text-green-600">Payment Successful!</h1>
      <p className="mt-4 text-gray-700">Thank you for your purchase. Your order has been placed successfully.</p>
      <a href="/" className="btn mt-20">Back to Home</a>
    </div>
  );
}
