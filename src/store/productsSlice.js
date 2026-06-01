import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Fetch Products (supporting optional category, search, and pagination parameters)
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ limit = 8, skip = 0, category = '', search = '' }, { rejectWithValue }) => {
    try {
      let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      
      if (category) {
        url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
      } else if (search) {
        url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`;
      }

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      return data; // Returns { products, total, skip, limit }
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Fetch all product categories
export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://dummyjson.com/products/category-list');
      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }
      const data = await response.json();
      return data; // Returns string[]
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  categories: [],
  loading: false,
  categoriesLoading: false,
  error: null,
  // Pagination
  total: 0,
  currentPage: 1,
  limit: 8,
  // Filtering & Sorting
  selectedCategory: '',
  searchQuery: '',
  sortOption: '', // 'price-asc', 'price-desc', 'rating', 'discount-desc', ''
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.searchQuery = ''; // Clear search when category changes
      state.currentPage = 1; // Reset page
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.selectedCategory = ''; // Clear category when searching globally
      state.currentPage = 1; // Reset page
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setSortOption: (state, action) => {
      state.sortOption = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // fetchCategories
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesLoading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesLoading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.categoriesLoading = false;
      });
  },
});

export const {
  setSelectedCategory,
  setSearchQuery,
  setCurrentPage,
  setSortOption,
} = productsSlice.actions;

export default productsSlice.reducer;
