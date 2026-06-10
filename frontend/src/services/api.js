import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const login = (credentials) => api.post('/auth/login', credentials);
export const register = (userData) => api.post('/auth/register', userData);
export const getProfile = () => api.get('/users/me');
export const updateProfile = (userId, data) => api.put(`/users/${userId}`, data);

// Product APIs
export const getProducts = (params) => api.get('/products', { params });
export const getProduct = (id) => api.get(`/products/${id}`);
export const searchProducts = (query) => api.get('/products/search', { params: { q: query } });
export const getCategories = () => api.get('/products/categories');

// Cart APIs
export const getCart = () => api.get('/cart');
export const addToCart = (productId, quantity) => 
  api.post('/cart-items', { productId, quantity });
export const updateCartItem = (itemId, quantity) => 
  api.put(`/cart-items/${itemId}`, { productId: 0, quantity });
export const removeFromCart = (itemId) => api.delete(`/cart-items/${itemId}`);
export const clearCart = () => api.delete('/cart');

// Order APIs
export const createOrder = (orderData) => api.post('/orders', orderData);
export const getOrders = () => api.get('/orders');
export const getOrder = (id) => api.get(`/orders/${id}`);
export const cancelOrder = (id) => api.put(`/orders/${id}/cancel`);

// Payment APIs
export const processPayment = (paymentData) => api.post('/payments', paymentData);
export const getPaymentMethods = () => api.get('/payments');

// Dashboard APIs
export const getBuyerDashboard = () => api.get('/buyer/dashboard');
export const getSellerDashboard = () => api.get('/seller/dashboard');
export const getSellerProducts = () => api.get('/seller/products');
export const getSellerOrders = () => api.get('/seller/orders');
export const createProduct = (productData) => api.post('/products', productData);
export const updateProduct = (id, productData) => api.put(`/products/${id}`, productData);
export const deleteProductApi = (id) => api.delete(`/products/${id}`);
export const updateProductAsSeller = (id, productData) => api.put(`/seller/products/${id}`, productData);
export const deleteProductAsSeller = (id) => api.delete(`/seller/products/${id}`);

// Admin APIs
export const getAdminDashboard = () => api.get('/admin/dashboard');
export const getAdminUsers = () => api.get('/admin/users');
export const updateUserRole = (id, role) => api.put(`/admin/users/${id}/role`, { role });
export const getAdminProducts = (params) => api.get('/admin/products', { params });
export const updateAdminProduct = (id, productData) => api.put(`/admin/products/${id}`, productData);
export const deleteAdminProduct = (id) => api.delete(`/admin/products/${id}`);
export const getAdminOrders = (params) => api.get('/admin/orders', { params });
export const updateOrderStatus = (id, status) => api.put(`/admin/orders/${id}/status`, { status });
export const getAdminCategories = () => api.get('/admin/categories');
export const createAdminCategory = (category) => api.post('/admin/categories', category);
export const deleteAdminCategory = (id) => api.delete(`/admin/categories/${id}`);

export default api;