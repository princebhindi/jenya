import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchProducts, 
  fetchCategories, 
  setSelectedCategory, 
  setSearchQuery, 
  setCurrentPage, 
  setSortOption 
} from '../store/productsSlice';
import ProductCard from '../components/ProductCard';
import { Search, ChevronLeft, ChevronRight, SlidersHorizontal, Tag, RefreshCw } from 'lucide-react';

const Home = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { 
    items, 
    categories, 
    loading, 
    categoriesLoading, 
    error,
    total, 
    currentPage, 
    limit, 
    selectedCategory, 
    searchQuery, 
    sortOption 
  } = useSelector((state) => state.products);

  const [searchInput, setSearchInput] = useState(searchQuery);

  // Load categories and initial products on mount
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Load products when filter/pagination dependencies change
  useEffect(() => {
    const skip = (currentPage - 1) * limit;
    dispatch(fetchProducts({ 
      limit, 
      skip, 
      category: selectedCategory, 
      search: searchQuery 
    }));
  }, [dispatch, currentPage, limit, selectedCategory, searchQuery]);

  // Handle category selection
  const handleCategorySelect = (category) => {
    dispatch(setSelectedCategory(category));
    setSearchInput(''); // clear search input text
  };

  // Handle search submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(searchInput));
  };

  // Handle search input clearing
  const handleClearSearch = () => {
    setSearchInput('');
    dispatch(setSearchQuery(''));
  };

  // Client-side Sorting of fetched items
  const processedProducts = useMemo(() => {
    if (!items) return [];
    let result = [...items];

    if (sortOption === 'price-asc') {
      result.sort((a, b) => {
        const pA = a.discountPercentage ? a.price * (1 - a.discountPercentage / 100) : a.price;
        const pB = b.discountPercentage ? b.price * (1 - b.discountPercentage / 100) : b.price;
        return pA - pB;
      });
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => {
        const pA = a.discountPercentage ? a.price * (1 - a.discountPercentage / 100) : a.price;
        const pB = b.discountPercentage ? b.price * (1 - b.discountPercentage / 100) : b.price;
        return pB - pA;
      });
    } else if (sortOption === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortOption === 'discount-desc') {
      result.sort((a, b) => b.discountPercentage - a.discountPercentage);
    }

    return result;
  }, [items, sortOption]);

  // Pagination totals
  const totalPages = Math.ceil(total / limit) || 1;

  const handlePrevPage = () => {
    if (currentPage > 1) {
      dispatch(setCurrentPage(currentPage - 1));
      window.scrollTo({ top: 350, behavior: 'smooth' });
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      dispatch(setCurrentPage(currentPage + 1));
      window.scrollTo({ top: 350, behavior: 'smooth' });
    }
  };

  const handlePageSelect = (page) => {
    dispatch(setCurrentPage(page));
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  return (
    <div className="home-page">
      {/* Hero Welcome Banner */}
      <section className="hero-banner" aria-labelledby="welcome-heading">
        <div className="hero-content">
          <span className="hero-tag">EXCLUSIVE SHOPPING</span>
          <h1 id="welcome-heading">Welcome back, <span className="highlight-text">{user?.firstName || 'Valued Guest'}</span>!</h1>
          <p className="hero-description">Discover curated collections, search your favorite products, and experience frictionless checkout today.</p>
        </div>
        <div className="hero-gradient-overlay"></div>
      </section>

      {/* Control Panel: Search, Sort, Filter Bar */}
      <section className="controls-bar" aria-label="Filters and Sorting">
        <form onSubmit={handleSearchSubmit} className="search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search products by title, brand, or details..." 
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            id="product-search-input"
          />
          {searchInput && (
            <button type="button" onClick={handleClearSearch} className="btn-clear-search" id="clear-search-btn">
              ✕
            </button>
          )}
          <button type="submit" className="btn btn-search-submit" id="search-submit-btn">Search</button>
        </form>

        <div className="sorting-selector-wrapper">
          <SlidersHorizontal size={16} />
          <select 
            value={sortOption} 
            onChange={(e) => dispatch(setSortOption(e.target.value))}
            className="sort-dropdown"
            id="sort-select"
            aria-label="Sort products"
          >
            <option value="">Default Sorting</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Customer Rated</option>
            <option value="discount-desc">Biggest Discount First</option>
          </select>
        </div>
      </section>

      {/* Main Grid Layout */}
      <div className="main-content-layout">
        {/* Categories Sidebar */}
        <aside className="sidebar-categories">
          <div className="sidebar-header">
            <Tag size={16} />
            <h2>Categories</h2>
          </div>
          
          {categoriesLoading ? (
            <div className="sidebar-loader">
              <RefreshCw size={24} className="spin-animation" />
            </div>
          ) : (
            <ul className="categories-list">
              <li>
                <button 
                  onClick={() => handleCategorySelect('')}
                  className={`btn-category-link ${selectedCategory === '' ? 'active' : ''}`}
                  id="category-all"
                >
                  All Categories
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat}>
                  <button 
                    onClick={() => handleCategorySelect(cat)}
                    className={`btn-category-link ${selectedCategory === cat ? 'active' : ''}`}
                    id={`category-${cat}`}
                  >
                    {cat.replace(/-/g, ' ')}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>

        {/* Products Display Section */}
        <main className="products-display-section">
          {error && (
            <div className="error-state-box">
              <p>Oops! Something went wrong while loading products: {error}</p>
            </div>
          )}

          {loading ? (
            <div className="main-loader-container">
              <RefreshCw size={48} className="spin-animation brand-color-icon" />
              <p>Fetching beautiful products for you...</p>
            </div>
          ) : processedProducts.length === 0 ? (
            <div className="no-products-state">
              <div className="search-fail-illustration">🔍</div>
              <h3>No products found</h3>
              <p>We couldn't find any products matching your current filters or search terms. Try clearing them!</p>
              <button 
                onClick={() => {
                  dispatch(setSelectedCategory(''));
                  dispatch(setSearchQuery(''));
                  setSearchInput('');
                }}
                className="btn btn-reset-filters"
                id="reset-filters-btn"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="products-grid">
                {processedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <nav className="pagination-container" aria-label="Products pagination">
                  <button 
                    onClick={handlePrevPage} 
                    className="btn btn-pagination-arrow"
                    disabled={currentPage === 1}
                    aria-label="Previous Page"
                    id="prev-page-btn"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <div className="pagination-numbers">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageSelect(page)}
                        className={`btn-pagination-number ${currentPage === page ? 'active' : ''}`}
                        id={`page-btn-${page}`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button 
                    onClick={handleNextPage} 
                    className="btn btn-pagination-arrow"
                    disabled={currentPage === totalPages}
                    aria-label="Next Page"
                    id="next-page-btn"
                  >
                    <ChevronRight size={18} />
                  </button>
                </nav>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Home;
