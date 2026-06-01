import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { selectCartTotalCount } from '../store/cartSlice';
import { ShoppingBag, ShoppingCart, LogOut, Home } from 'lucide-react';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const cartItemCount = useSelector(selectCartTotalCount);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <div className="brand-logo">
            <ShoppingBag className="logo-icon" />
          </div>
          <span className="brand-name">ShopSphere</span>
        </Link>

        {isAuthenticated && (
          <div className="navbar-nav">
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              <Home size={18} />
              <span>Home</span>
            </Link>

            <Link 
              to="/checkout" 
              className={`nav-link cart-link ${isActive('/checkout') ? 'active' : ''}`}
              aria-label="Shopping Cart"
              id="nav-cart-btn"
            >
              <div className="cart-icon-wrapper">
                <ShoppingCart size={18} />
                {cartItemCount > 0 && (
                  <span className="cart-badge pulse-animation">{cartItemCount}</span>
                )}
              </div>
              <span>Cart</span>
            </Link>

            <div className="nav-divider"></div>

            {user && (
              <div className="user-profile">
                <img 
                  src={user.image || 'https://dummyjson.com/icon/emilys/128'} 
                  alt={user.username} 
                  className="user-avatar"
                />
                <span className="user-name">Hi, {user.firstName || 'User'}</span>
              </div>
            )}

            <button 
              onClick={handleLogout} 
              className="btn btn-logout" 
              title="Logout"
              aria-label="Logout"
              id="logout-btn"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
