import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../state/CartContext';
import { AuthContext } from '../state/AuthContext';

export default function Navbar() {
  const { items } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-500 rounded flex items-center justify-center text-white font-bold">SP</div>
          <div className="text-lg font-semibold">Phone Store</div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link to="/" className="hidden md:inline">Products</Link>
          <Link to="/cart" className="relative">
            <span className="inline-block px-3 py-2 rounded">Cart</span>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-red-500 text-white text-xs">{count}</span>
            )}
          </Link>

          {user ? (
            <>
              <span className="hidden sm:inline text-sm text-gray-700">Hi, {user.name ?? user.email}</span>
              <button onClick={logout} className="btn-ghost">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Login</Link>
              <Link to="/signup" className="btn">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
