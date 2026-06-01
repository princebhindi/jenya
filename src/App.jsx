import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Home from './pages/Home';
import Checkout from './pages/Checkout';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className="app-root-layout">
          {/* Global Sticky Navigation Bar */}
          <Navbar />

          {/* Main Layout Content Container */}
          <div className="app-main-content">
            <Routes>
              {/* Public Authentication Route */}
              <Route path="/login" element={<Login />} />

              {/* Protected Storefront Routes */}
              <Route 
                path="/" 
                element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/checkout" 
                element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                } 
              />

              {/* Catch-all Wildcard Route to prevent broken URLs */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>

          {/* Footer details (SEO-friendly) */}
          <footer className="footer">
            <div className="footer-content">
              <p>&copy; {new Date().getFullYear()} ShopSphere. Built as a high-fidelity MERN / React experience.</p>
              <div className="footer-links">
                <a href="#privacy">Privacy Policy</a>
                <span className="dot">•</span>
                <a href="#terms">Terms of Service</a>
                <span className="dot">•</span>
                <a href="#support">Customer Support</a>
              </div>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
