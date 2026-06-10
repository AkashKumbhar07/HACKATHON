import React, { createContext, useState, useContext, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';
import {
  getCart,
  addToCart as apiAddToCart,
  updateCartItem as apiUpdateCartItem,
  removeFromCart as apiRemoveFromCart,
  clearCart as apiClearCart,
} from '../services/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const { isAuthenticated } = useAuth();
  const prevAuth = useRef(isAuthenticated);

  useEffect(() => {
    const justLoggedIn = isAuthenticated && !prevAuth.current;
    prevAuth.current = isAuthenticated;

    if (isAuthenticated) {
      const doSync = async () => {
        if (justLoggedIn) {
          const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
          if (localCart.length > 0) {
            for (const item of localCart) {
              if (item.productId) {
                try { await apiAddToCart(item.productId, item.quantity); } catch { /* skip */ }
              }
            }
            localStorage.removeItem('cart');
          }
        }
        await fetchCart();
      };
      doSync();
    } else {
      const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCart(localCart);
      calculateCartTotals(localCart);
    }
  }, [isAuthenticated]);

  const flattenCartItems = (cartData) => {
    // Backend returns Cart object with cartItems array containing nested product
    const items = Array.isArray(cartData) ? cartData : (cartData?.cartItems || []);
    return items.map(item => ({
      id: item.id,
      quantity: item.quantity,
      productId: item.product?.id,
      name: item.product?.name,
      price: item.product?.price,
      description: item.product?.description,
      imageUrl: item.product?.imageUrl,
      stock: item.product?.stockQuantity,
    }));
  };

  const fetchCart = async () => {
    setLoading(true);
    try {
      const response = await getCart();
      const flatItems = flattenCartItems(response.data);
      setCart(flatItems);
      calculateCartTotals(flatItems);
    } catch (error) {
      console.error('Error fetching cart:', error);
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const calculateCartTotals = (cartItems) => {
    const total = cartItems.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    setCartTotal(total);
    setCartCount(count);
  };

  const addToCart = async (product, quantity = 1) => {
    try {
      if (isAuthenticated) {
        await apiAddToCart(product.id, quantity);
        await fetchCart();
      } else {
        // Handle local cart for non-authenticated users
        const localCart = [...cart];
        const existingItem = localCart.find(item => item.productId === product.id);
        
        if (existingItem) {
          existingItem.quantity += quantity;
        } else {
          localCart.push({ ...product, productId: product.id, quantity });
        }
        
        setCart(localCart);
        calculateCartTotals(localCart);
        localStorage.setItem('cart', JSON.stringify(localCart));
      }
      
      toast.success('Added to cart!');
      return { success: true };
    } catch (error) {
      toast.error('Failed to add to cart');
      return { success: false, error: error.message };
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      if (quantity <= 0) {
        return removeFromCart(itemId);
      }

      if (isAuthenticated) {
        await apiUpdateCartItem(itemId, quantity);
        await fetchCart();
      } else {
        const localCart = cart.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        );
        setCart(localCart);
        calculateCartTotals(localCart);
        localStorage.setItem('cart', JSON.stringify(localCart));
      }
      
      return { success: true };
    } catch (error) {
      toast.error('Failed to update cart');
      return { success: false, error: error.message };
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      if (isAuthenticated) {
        await apiRemoveFromCart(itemId);
        await fetchCart();
      } else {
        const localCart = cart.filter(item => item.id !== itemId);
        setCart(localCart);
        calculateCartTotals(localCart);
        localStorage.setItem('cart', JSON.stringify(localCart));
      }
      
      toast.success('Removed from cart');
      return { success: true };
    } catch (error) {
      toast.error('Failed to remove from cart');
      return { success: false, error: error.message };
    }
  };

  const clearCart = async () => {
    try {
      if (isAuthenticated) {
        await apiClearCart();
      } else {
        localStorage.removeItem('cart');
      }
      
      setCart([]);
      setCartTotal(0);
      setCartCount(0);
      toast.success('Cart cleared');
      return { success: true };
    } catch (error) {
      toast.error('Failed to clear cart');
      return { success: false, error: error.message };
    }
  };

  const syncCartAfterLogin = async () => {
    const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (localCart.length === 0) return;
    try {
      for (const item of localCart) {
        if (item.productId) {
          try {
            await apiAddToCart(item.productId, item.quantity);
          } catch {
            // skip items that fail
          }
        }
      }
      localStorage.removeItem('cart');
      await fetchCart();
    } catch {
      // ignore sync errors
    }
  };

  const getCartItemCount = (productId) => {
    const item = cart.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  };

  const isInCart = (productId) => {
    return cart.some(item => item.productId === productId);
  };

  const value = {
    cart,
    loading,
    cartTotal,
    cartCount,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    fetchCart,
    syncCartAfterLogin,
    getCartItemCount,
    isInCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};