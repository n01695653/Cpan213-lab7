/**
 * Products Slice
 * Manages the state for products including:
 * - Loading state
 * - Product list
 * - Error handling
 * - Async fetching from API
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProductsFromAPI } from '../api/products'; // Import from API service

// Async thunk for fetching products from API
// createAsyncThunk handles the promise lifecycle automatically
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts', // Action type prefix
  async () => {
    // Use the API service instead of having the logic here
    const products = await fetchProductsFromAPI();
    return products;
  }
);

// Create the products slice
const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],    // Array of product objects
    loading: false,    // Loading state for UI feedback
    error: null,    // Error message if fetch fails
  },
  reducers: {
    // Regular reducers (none needed for this example)
  },
  extraReducers: (builder) => {
    // Handle async action states
    builder
      // When fetch starts
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // When fetch succeeds
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      // When fetch fails
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default productsSlice.reducer;