import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Box,
  TextField,
  Chip,
} from '@mui/material';
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateCartItem, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0 && newQuantity <= item.stock) {
      updateCartItem(item.id, newQuantity);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      layout
    >
      <Card
        sx={{
          display: 'flex',
          mb: 2,
          position: 'relative',
          '&:hover': { boxShadow: 3 },
        }}
      >
        <CardMedia
          component="img"
          sx={{ width: 120, height: 120, objectFit: 'cover' }}
          image={item.imageUrl || '/placeholder-product.jpg'}
          alt={item.name}
        />
        
        <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
              {item.name}
            </Typography>
            <IconButton
              size="small"
              color="error"
              onClick={handleRemove}
              sx={{ ml: 2 }}
            >
              <DeleteIcon />
            </IconButton>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {item.description}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                size="small"
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                <RemoveIcon />
              </IconButton>
              
              <TextField
                size="small"
                value={item.quantity}
                onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                inputProps={{
                  min: 1,
                  max: item.stock,
                  style: { textAlign: 'center', width: 50 },
                }}
                type="number"
              />
              
              <IconButton
                size="small"
                onClick={() => handleQuantityChange(item.quantity + 1)}
                disabled={item.quantity >= item.stock}
              >
                <AddIcon />
              </IconButton>

              {item.stock <= 5 && (
                <Chip
                  label={`Only ${item.stock} left`}
                  color="warning"
                  size="small"
                  sx={{ ml: 1 }}
                />
              )}
            </Box>

            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                ${(item.price * item.quantity).toFixed(2)}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                ${item.price} each
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default CartItem;