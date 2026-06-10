import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  Box,
  Divider,
  TextField,
  Alert,
  Chip,
  IconButton,
} from '@mui/material';
import {
  ShoppingCart as CartIcon,
  Delete as DeleteIcon,
  LocalOffer as OfferIcon,
  ArrowForward as ArrowForwardIcon,
  RemoveShoppingCart as EmptyCartIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, cartCount, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const shippingCost = cartTotal > 99 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const finalTotal = cartTotal + shippingCost + tax - discount;

  const handleApplyCoupon = () => {
    const code = couponCode.toUpperCase();
    if (code === 'SAVE10') {
      setDiscount(cartTotal * 0.1);
      toast.success('Coupon applied! 10% off');
    } else if (code === 'SAVE20') {
      setDiscount(cartTotal * 0.2);
      toast.success('Coupon applied! 20% off');
    } else if (code) {
      setDiscount(0);
      toast.error('Invalid coupon code');
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
    } else {
      navigate('/checkout');
    }
  };

  if (cart.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Paper
            sx={{
              p: 6,
              textAlign: 'center',
              borderRadius: 3,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
            }}
          >
            <EmptyCartIcon sx={{ fontSize: 80, mb: 3 }} />
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              Your Cart is Empty
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, opacity: 0.9 }}>
              Looks like you haven't added anything to your cart yet.
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/')}
              sx={{
                backgroundColor: 'white',
                color: 'primary.main',
                '&:hover': {
                  backgroundColor: 'grey.100',
                },
              }}
            >
              Start Shopping
            </Button>
          </Paper>
        </motion.div>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
        Shopping Cart
        <Chip
          label={`${cartCount} items`}
          color="primary"
          sx={{ ml: 2 }}
        />
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                Cart Items
              </Typography>
              <Button
                color="error"
                startIcon={<DeleteIcon />}
                onClick={clearCart}
              >
                Clear Cart
              </Button>
            </Box>
            <Divider sx={{ mb: 3 }} />
            
            <AnimatePresence>
              {cart.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </AnimatePresence>
          </Paper>

          {/* Coupon Section */}
          <Paper sx={{ p: 3, mt: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              <OfferIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
              Have a Coupon?
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <TextField
                fullWidth
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                size="small"
              />
              <Button
                variant="outlined"
                onClick={handleApplyCoupon}
              >
                Apply
              </Button>
            </Box>
            {discount > 0 && (
              <Alert severity="success" sx={{ mt: 2 }}>
                Coupon applied! You saved ${discount.toFixed(2)}
              </Alert>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CartPage;
