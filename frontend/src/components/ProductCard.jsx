import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Rating,
  Box,
  Chip,
  IconButton,
  Skeleton,
} from '@mui/material';
import {
  AddShoppingCart as AddIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  RemoveRedEye as ViewIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product, loading = false }) => {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    await addToCart(product);
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleViewProduct = () => {
    navigate(`/product/${product.id}`);
  };

  if (loading) {
    return (
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Skeleton variant="rectangular" height={200} />
        <CardContent>
          <Skeleton variant="text" height={32} />
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" />
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -8 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          cursor: 'pointer',
          '&:hover': {
            boxShadow: 6,
            '& .product-overlay': {
              opacity: 1,
            },
          },
        }}
        onClick={handleViewProduct}
      >
        {product.discount && (
          <Chip
            label={`-${product.discount}%`}
            color="error"
            size="small"
            sx={{
              position: 'absolute',
              top: 10,
              right: 10,
              zIndex: 1,
              fontWeight: 'bold',
            }}
          />
        )}

        <Box sx={{ position: 'relative', paddingTop: '75%' }}>
          <CardMedia
            component="img"
            image={product.imageUrl || '/placeholder-product.jpg'}
            alt={product.name}
            onLoad={() => setImageLoading(false)}
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: imageLoading ? 'none' : 'block',
            }}
          />
          {imageLoading && (
            <Skeleton
              variant="rectangular"
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
              }}
            />
          )}
          
          <Box
            className="product-overlay"
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              opacity: 0,
              transition: 'opacity 0.3s ease',
            }}
          >
            <IconButton
              sx={{ color: 'white' }}
              onClick={(e) => {
                e.stopPropagation();
                handleViewProduct();
              }}
            >
              <ViewIcon />
            </IconButton>
            <IconButton
              sx={{ color: isFavorite ? 'error.main' : 'white' }}
              onClick={handleToggleFavorite}
            >
              {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
          </Box>
        </Box>

        <CardContent sx={{ flexGrow: 1, pb: 1 }}>
          <Typography
            gutterBottom
            variant="h6"
            component="div"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              fontWeight: 600,
            }}
          >
            {product.name}
          </Typography>
          
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              minHeight: 40,
            }}
          >
            {product.description}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, mb: 1 }}>
            <Rating
              value={product.rating || 4}
              readOnly
              size="small"
              precision={0.5}
            />
            <Typography variant="caption" sx={{ ml: 1 }}>
              ({product.reviewCount || 0})
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
              ${product.price}
            </Typography>
            {product.originalPrice && (
              <Typography
                variant="body2"
                sx={{ textDecoration: 'line-through', color: 'text.disabled' }}
              >
                ${product.originalPrice}
              </Typography>
            )}
          </Box>
        </CardContent>

        <CardActions sx={{ p: 2, pt: 0 }}>
          <Button
            fullWidth
            variant={isInCart(product.id) ? 'outlined' : 'contained'}
            color="primary"
            startIcon={<AddIcon />}
            onClick={handleAddToCart}
            sx={{
              fontWeight: 600,
              '&:hover': {
                transform: 'scale(1.02)',
              },
            }}
          >
            {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
          </Button>
        </CardActions>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
