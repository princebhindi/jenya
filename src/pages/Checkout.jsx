import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { 
  removeFromCart, 
  updateQuantity, 
  clearCart, 
  selectCartTotalPrice, 
  selectCartTotalCount 
} from '../store/cartSlice';
import { Trash2, Plus, Minus, CreditCard, ShoppingBag, CheckCircle, ArrowLeft } from 'lucide-react';

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const totalCount = useSelector(selectCartTotalCount);
  const finalTotal = useSelector(selectCartTotalPrice);

  const [orderSuccess, setOrderSuccess] = useState(false);
  const [successOrderDetails, setSuccessOrderDetails] = useState({ count: 0, total: 0 });

  // Calculate totals details (original subtotal and discount savings)
  const originalSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountSavings = originalSubtotal - finalTotal;

  const handleQtyChange = (id, currentQty, amount) => {
    const newQty = currentQty + amount;
    if (newQty >= 1) {
      dispatch(updateQuantity({ id, quantity: newQty }));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return;
    
    // Lock details in local state for success modal
    setSuccessOrderDetails({
      count: totalCount,
      total: finalTotal
    });
    
    // Clear redux cart state and localStorage
    dispatch(clearCart());
    setOrderSuccess(true);
  };

  const handleCloseSuccess = () => {
    setOrderSuccess(false);
    navigate('/');
  };

  return (
    <div className="checkout-page">
      {orderSuccess ? (
        /* Order Success Screen */
        <div className="order-success-overlay" id="order-success-modal">
          <div className="order-success-card animate-scale-up">
            <div className="success-icon-wrapper">
              <CheckCircle className="success-icon animate-bounce-subtle" size={64} />
            </div>
            <h1 className="success-title">Order Placed Successfully!</h1>
            <p className="success-message">Thank you for your purchase. Your payment has been processed and your package is being prepared.</p>
            
            <div className="success-receipt-details">
              <div className="receipt-row">
                <span>Items Purchased:</span>
                <strong>{successOrderDetails.count} items</strong>
              </div>
              <div className="receipt-row">
                <span>Amount Paid:</span>
                <strong className="success-price">${successOrderDetails.total.toFixed(2)}</strong>
              </div>
              <div className="receipt-row">
                <span>Shipping Status:</span>
                <span className="shipping-badge">Priority (Free)</span>
              </div>
            </div>

            <button 
              onClick={handleCloseSuccess} 
              className="btn btn-success-continue"
              id="continue-shopping-btn"
            >
              <ShoppingBag size={18} />
              <span>Continue Shopping</span>
            </button>
          </div>
        </div>
      ) : cartItems.length === 0 ? (
        /* Empty Cart State */
        <div className="empty-cart-state">
          <div className="empty-cart-illustration">🛒</div>
          <h2>Your shopping cart is empty</h2>
          <p className="empty-cart-text">Looks like you haven't added anything to your cart yet. Explore our premium store and grab some gorgeous products!</p>
          <Link to="/" className="btn btn-go-home" id="empty-cart-back-btn">
            <ArrowLeft size={18} />
            <span>Go Back to Home</span>
          </Link>
        </div>
      ) : (
        /* Cart Review and Summary Area */
        <div className="checkout-content-container">
          <div className="checkout-header-row">
            <Link to="/" className="btn-back-link">
              <ArrowLeft size={16} />
              <span>Back to Store</span>
            </Link>
            <h1>Review Your Shopping Cart</h1>
            <p className="cart-subtitle">You have {totalCount} items in your basket.</p>
          </div>

          <div className="checkout-grid">
            {/* Left Side: Items List */}
            <main className="cart-items-panel" aria-label="Cart items">
              <div className="cart-items-list">
                {cartItems.map((item) => {
                  const hasDiscount = item.discountPercentage > 0;
                  const itemFinalPrice = hasDiscount
                    ? item.price * (1 - item.discountPercentage / 100)
                    : item.price;
                  const lineTotal = itemFinalPrice * item.quantity;

                  return (
                    <article className="cart-item" key={item.id} id={`cart-item-${item.id}`}>
                      <div className="item-img-container">
                        <img 
                          src={item.thumbnail || item.images?.[0] || 'https://via.placeholder.com/100'} 
                          alt={item.title} 
                          className="item-image"
                        />
                      </div>

                      <div className="item-details">
                        <span className="item-category-tag">{item.category}</span>
                        <h2 className="item-title">{item.title}</h2>
                        
                        <div className="item-unit-price">
                          {hasDiscount ? (
                            <>
                              <span className="old-unit-price">${item.price.toFixed(2)}</span>
                              <span className="new-unit-price">${itemFinalPrice.toFixed(2)}</span>
                            </>
                          ) : (
                            <span className="new-unit-price">${item.price.toFixed(2)}</span>
                          )}
                          <span className="unit-label">each</span>
                        </div>
                      </div>

                      {/* Quantity Selector controls */}
                      <div className="item-quantity-controls">
                        <button 
                          onClick={() => handleQtyChange(item.id, item.quantity, -1)}
                          className="btn-qty-arrow"
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                          id={`qty-dec-${item.id}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="qty-number-display">{item.quantity}</span>
                        <button 
                          onClick={() => handleQtyChange(item.id, item.quantity, 1)}
                          className="btn-qty-arrow"
                          aria-label="Increase quantity"
                          id={`qty-inc-${item.id}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Line Total price display */}
                      <div className="item-line-total">
                        <span>${lineTotal.toFixed(2)}</span>
                      </div>

                      {/* Delete button */}
                      <button 
                        onClick={() => handleRemove(item.id)}
                        className="btn-remove-item"
                        title="Remove product"
                        aria-label={`Remove ${item.title}`}
                        id={`remove-btn-${item.id}`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </article>
                  );
                })}
              </div>
            </main>

            {/* Right Side: Order Summary Panel */}
            <aside className="order-summary-panel">
              <div className="summary-card">
                <div className="summary-header">
                  <CreditCard size={18} />
                  <h2>Order Summary</h2>
                </div>

                <div className="summary-breakdown">
                  <div className="breakdown-row">
                    <span>Subtotal (Items)</span>
                    <span>${originalSubtotal.toFixed(2)}</span>
                  </div>
                  
                  {discountSavings > 0 && (
                    <div className="breakdown-row discount-row">
                      <span>Discount Savings</span>
                      <span>-${discountSavings.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="breakdown-row">
                    <span>Shipping fee</span>
                    <span className="shipping-free-label">FREE</span>
                  </div>

                  <div className="breakdown-divider"></div>

                  <div className="breakdown-row total-row">
                    <span>Grand Total</span>
                    <span className="grand-total-price">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  onClick={handlePlaceOrder} 
                  className="btn btn-place-order"
                  id="place-order-btn"
                >
                  <span>Place Your Order</span>
                </button>

                <p className="payment-security-notice">🔒 Secured checkout powered by dummyjson. Secure JWT transactions.</p>
              </div>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
