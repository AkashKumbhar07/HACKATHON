import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

import theme from './theme/theme';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { NotificationProvider } from './context/NotificationContext';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ProfilePage from './pages/ProfilePage';
import ProductDetailPage from './pages/ProductDetailPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import ShopPage from './pages/ShopPage';
import GenericPage from './pages/GenericPage';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import Footer from './components/Footer';
import DashboardRedirect from './pages/dashboard/DashboardRedirect';
import BuyerDashboard from './pages/dashboard/BuyerDashboard';
import SellerDashboard from './pages/dashboard/SellerDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import ProductForm from './pages/dashboard/ProductForm';
import AdminUsersPage from './pages/dashboard/AdminUsersPage';
import AdminOrdersPage from './pages/dashboard/AdminOrdersPage';
import AdminProductsPage from './pages/dashboard/AdminProductsPage';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AuthProvider>
          <CartProvider>
            <NotificationProvider>
              <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                <Navbar />
                <Box component="main" sx={{ flexGrow: 1, pt: 8 }}>
                  <ErrorBoundary>
                  <AnimatePresence mode="wait">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/register" element={<RegisterPage />} />
                      <Route path="/product/:id" element={<ProductDetailPage />} />

                      {/* Dashboard routes */}
                      <Route path="/dashboard" element={<ProtectedRoute><DashboardRedirect /></ProtectedRoute>} />
                      <Route path="/dashboard/buyer" element={<ProtectedRoute requiredRole="BUYER"><BuyerDashboard /></ProtectedRoute>} />
                      <Route path="/dashboard/seller" element={<ProtectedRoute requiredRole="SELLER"><SellerDashboard /></ProtectedRoute>} />
                      <Route path="/dashboard/seller/products/new" element={<ProtectedRoute requiredRole="SELLER"><ProductForm /></ProtectedRoute>} />
                      <Route path="/dashboard/seller/products/:id/edit" element={<ProtectedRoute requiredRole="SELLER"><ProductForm /></ProtectedRoute>} />
                      <Route path="/dashboard/admin" element={<ProtectedRoute requiredRole="ADMIN"><AdminDashboard /></ProtectedRoute>} />
                      <Route path="/dashboard/admin/users" element={<ProtectedRoute requiredRole="ADMIN"><AdminUsersPage /></ProtectedRoute>} />
                      <Route path="/dashboard/admin/orders" element={<ProtectedRoute requiredRole="ADMIN"><AdminOrdersPage /></ProtectedRoute>} />
                      <Route path="/dashboard/admin/products" element={<ProtectedRoute requiredRole="ADMIN"><AdminProductsPage /></ProtectedRoute>} />
                      <Route
                        path="/cart"
                        element={
                          <ProtectedRoute>
                            <CartPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/checkout"
                        element={
                          <ProtectedRoute>
                            <CheckoutPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/profile"
                        element={
                          <ProtectedRoute>
                            <ProfilePage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/orders"
                        element={
                          <ProtectedRoute>
                            <OrderHistoryPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/order/:id"
                        element={
                          <ProtectedRoute>
                            <OrderHistoryPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route path="/shop" element={<ShopPage />} />
                      <Route path="/search" element={<ShopPage />} />
                      <Route path="/categories" element={<GenericPage title="Categories" />} />
                      <Route path="/about" element={<GenericPage title="About Us" />} />
                      <Route path="/careers" element={<GenericPage title="Careers" />} />
                      <Route path="/press" element={<GenericPage title="Press" />} />
                      <Route path="/blog" element={<GenericPage title="Blog" />} />
                      <Route path="/help" element={<GenericPage title="Help Center" />} />
                      <Route path="/contact" element={<GenericPage title="Contact Us" />} />
                      <Route path="/shipping" element={<GenericPage title="Shipping Information" />} />
                      <Route path="/returns" element={<GenericPage title="Returns & Exchanges" />} />
                      <Route path="/privacy" element={<GenericPage title="Privacy Policy" />} />
                      <Route path="/terms" element={<GenericPage title="Terms & Conditions" />} />
                      <Route path="/cookies" element={<GenericPage title="Cookie Policy" />} />
                      <Route path="/disclaimer" element={<GenericPage title="Disclaimer" />} />
                      <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                  </AnimatePresence>
                  </ErrorBoundary>
                </Box>
                <Footer />
              </Box>
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 3000,
                  style: {
                    background: '#363636',
                    color: '#fff',
                  },
                }}
              />
            </NotificationProvider>
          </CartProvider>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;