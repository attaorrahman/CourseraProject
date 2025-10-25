import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Leaf } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

const Header = () => {
  const location = useLocation();
  const totalItems = useSelector((state: RootState) => state.cart.totalItems);
  const isLandingPage = location.pathname === '/';

  if (isLandingPage) {
    return null;
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <Leaf className="w-8 h-8 text-emerald-600 group-hover:text-emerald-700 transition-colors" />
            <span className="text-2xl font-bold text-emerald-900 group-hover:text-emerald-700 transition-colors">
              Green Haven
            </span>
          </Link>

          <nav className="flex items-center space-x-8">
            <Link
              to="/products"
              className={`text-base font-medium transition-colors ${
                location.pathname === '/products'
                  ? 'text-emerald-700 border-b-2 border-emerald-700'
                  : 'text-gray-700 hover:text-emerald-700'
              }`}
            >
              Products
            </Link>

            <Link
              to="/cart"
              className="relative group flex items-center space-x-2"
            >
              <ShoppingCart
                className={`w-6 h-6 transition-colors ${
                  location.pathname === '/cart'
                    ? 'text-emerald-700'
                    : 'text-gray-700 group-hover:text-emerald-700'
                }`}
              />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
