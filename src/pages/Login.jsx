import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, clearError } from '../store/authSlice';
import { ShoppingBag, Lock, User, Eye, EyeOff, AlertTriangle, ArrowRight } from 'lucide-react';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Demo credentials for easy testing
  const demoAccounts = [
    { name: 'Emily (emilys)', username: 'emilys', pass: 'emilyspass' },
    { name: 'Michael (michaelw)', username: 'michaelw', pass: 'michaelwpass' },
  ];

  useEffect(() => {
    // If already authenticated, redirect to home
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
    // Clean up error state on mount
    dispatch(clearError());
  }, [isAuthenticated, navigate, dispatch]);

  const handleDemoFill = (acc) => {
    setUsername(acc.username);
    setPassword(acc.pass);
    dispatch(clearError());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;
    dispatch(loginUser({ username, password }));
  };

  return (
    <div className="login-page">
      <div className="login-background-decorations">
        <div className="decor-orb orb-1"></div>
        <div className="decor-orb orb-2"></div>
      </div>

      <div className="login-card-wrapper">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo">
              <ShoppingBag className="logo-icon" size={32} />
            </div>
            <h1 className="login-title">ShopSphere</h1>
            <p className="login-subtitle">Sign in to your account to start shopping</p>
          </div>

          {error && (
            <div className="login-error-alert" role="alert" id="login-error">
              <AlertTriangle size={18} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="username-input">Username</label>
              <div className="input-icon-wrapper">
                <User className="input-icon" size={18} />
                <input
                  type="text"
                  id="username-input"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password-input">Password</label>
              <div className="input-icon-wrapper">
                <Lock className="input-icon" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-login-submit"
              disabled={loading}
              id="login-submit-btn"
            >
              {loading ? (
                <div className="loader"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="quick-fill-section">
            <div className="quick-fill-title">
              <span className="line"></span>
              <span className="text">Quick Testing Accounts</span>
              <span className="line"></span>
            </div>
            <p className="quick-fill-subtitle">Click to auto-fill valid credentials</p>
            <div className="quick-fill-buttons">
              {demoAccounts.map((acc, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleDemoFill(acc)}
                  className="btn btn-demo-fill"
                  id={`demo-btn-${acc.username}`}
                >
                  {acc.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
