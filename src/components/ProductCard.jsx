import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { Star, ShoppingCart, Check } from 'lucide-react';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [isAdded, setIsAdded] = useState(false);

  // Calculate final discounted price
  const hasDiscount = product.discountPercentage > 0;
  const discountedPrice = hasDiscount
    ? (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
    : product.price.toFixed(2);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1200); // Visual feedback duration
  };

  return (
    <article className="product-card" id={`product-${product.id}`}>
      <div className="product-image-container">
        <img 
          src={product.thumbnail || product.images?.[0] || 'https://via.placeholder.com/200'} 
          alt={product.title} 
          className="product-image"
          loading="lazy"
        />
        {hasDiscount && (
          <span className="discount-tag">-{Math.round(product.discountPercentage)}% OFF</span>
        )}
      </div>

      <div className="product-info">
        <div className="product-category-row">
          <span className="product-category">{product.category}</span>
          <div className="product-rating">
            <Star className="star-icon" size={14} />
            <span>{product.rating?.toFixed(1) || '4.5'}</span>
          </div>
        </div>

        <h3 className="product-title" title={product.title}>{product.title}</h3>
        <p className="product-description" title={product.description}>{product.description}</p>

        <div className="product-price-row">
          <div className="price-container">
            {hasDiscount ? (
              <>
                <span className="original-price">${product.price.toFixed(2)}</span>
                <span className="current-price">${discountedPrice}</span>
              </>
            ) : (
              <span className="current-price">${product.price.toFixed(2)}</span>
            )}
          </div>

          <button 
            onClick={handleAddToCart}
            className={`btn btn-add-to-cart ${isAdded ? 'success' : ''}`}
            disabled={isAdded}
            id={`add-to-cart-${product.id}`}
            aria-label={`Add ${product.title} to cart`}
          >
            {isAdded ? (
              <>
                <Check size={16} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingCart size={16} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
