/**
 * API Service for Products
 * Handles all product-related API calls
 * Separates API logic from Redux slices
 */

import axios from 'axios';

// Base API URL (using FakeStore API as mentioned in troubleshooting)
const API_BASE_URL = 'https://fakestoreapi.com';

// Fetch all products from API
export const fetchProductsFromAPI = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch products from API');
  }
};

// Alternatively, you can keep the mock data but move it here
export const fetchMockProducts = async () => {
  // Simulate API call with fake data
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          title: 'Smartphone',
          price: 699.99,
          description: 'Latest model with 5G',
          image: 'https://via.placeholder.com/150',
        },
        {
          id: 2,
          title: 'Laptop',
          price: 1299.99,
          description: 'Powerful laptop for professionals',
          image: 'https://via.placeholder.com/150',
        },
        {
          id: 3,
          title: 'Headphones',
          price: 199.99,
          description: 'Noise-cancelling wireless headphones',
          image: 'https://via.placeholder.com/150',
        },
        {
          id: 4,
          title: 'Smart Watch',
          price: 399.99,
          description: 'Track your fitness and stay connected',
          image: 'https://via.placeholder.com/150',
        },
        {
          id: 5,
          title: 'Tablet',
          price: 549.99,
          description: '10-inch display with stylus support',
          image: 'https://via.placeholder.com/150',
        },
      ]);
    }, 1000);
  });
};