import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  Box,
  Rating,
  Chip,
  Tabs,
  Tab,
  Divider,
  TextField,
  IconButton,
  ImageList,
  ImageListItem,
  Breadcrumbs,
  Link,
  Skeleton,
  Alert,
} from '@mui/material';
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingCart as CartIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Share as ShareIcon,
  LocalShipping as ShippingIcon,
  Security as SecurityIcon,
  Assignment as ReturnIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/ProductImage';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { getProduct, getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { isAuthenticated } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [tabValue, setTabValue] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [relatedLoading, setRelatedLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product) {
      fetchRelatedProducts();
    }
  }, [product]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const response = await getProduct(id);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedProducts = async () => {
    setRelatedLoading(true);
    try {
      const response = await getProducts({ size: 4 });
      const allProducts = response.data.content || response.data;
      setRelatedProducts(allProducts.filter(p => p.id !== product.id).slice(0, 4));
    } catch (error) {
      console.error('Error fetching related products:', error);
    } finally {
      setRelatedLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    addToCart(product, quantity);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Skeleton variant="rectangular" height={500} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Skeleton variant="text" height={60} />
            <Skeleton variant="text" />
            <Skeleton variant="text" />
            <Skeleton variant="rectangular" height={100} sx={{ mt: 2 }} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4">Product not found</Typography>
        <Button variant="contained" onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Back to Shop
        </Button>
      </Container>
    );
  }

  const images = product.images || [
    product.imageUrl,
    'https://via.placeholder.com/600',
    'https://via.placeholder.com/600',
    'https://via.placeholder.com/600',
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          underline="hover"
          color="inherit"
          href="/"
          onClick={(e) => { e.preventDefault(); navigate('/'); }}
        >
          Home
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href="/shop"
          onClick={(e) => { e.preventDefault(); navigate('/shop'); }}
        >
          Shop
        </Link>
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        {/* Product Images */}
        <Grid item xs={12} md={6}>
          <Box>
            <Swiper
              spaceBetween={10}
              navigation={true}
              thumbs={{ swiper: thumbsSwiper }}
              modules={[FreeMode, Navigation, Thumbs]}
              style={{ marginBottom: 10, borderRadius: 8, overflow: 'hidden' }}
            >
              {images.map((image, index) => (
                <SwiperSlide key={index}>
                  <ProductImage
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    sx={{ width: '100%', height: 400 }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={10}
              slidesPerView={4}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Navigation, Thumbs]}
            >
              {images.map((image, index) => (
                <SwiperSlide key={index} style={{ cursor: 'pointer' }}>
                  <ProductImage
                    src={image}
                    alt={`Thumb ${index + 1}`}
                    sx={{ width: '100%', height: 80, borderRadius: 1 }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
        </Grid>

        {/* Product Info */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ mb: 2 }}>
              {product.category?.name && (
                <Chip label={product.category.name} size="small" sx={{ mr: 1 }} />
              )}
              {product.isNew && (
                <Chip label="New" color="secondary" size="small" sx={{ mr: 1 }} />
              )}
              {product.stock <= 5 && (
                <Chip label={`Only ${product.stock} left`} color="warning" size="small" />
              )}
            </Box>

            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              {product.name}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating value={product.rating || 4.5} readOnly precision={0.5} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                ({product.reviewCount || 0} reviews)
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2, mb: 3 }}>
              <Typography variant="h3" color="primary" sx={{ fontWeight: 700 }}>
                ${product.price}
              </Typography>
              {product.originalPrice && (
                <Typography
                  variant="h5"
                  sx={{ textDecoration: 'line-through', color: 'text.disabled' }}
                >
                  ${product.originalPrice}
                </Typography>
              )}
              {product.discount && (
                <Chip
                  label={`${product.discount}% OFF`}
                  color="error"
                  sx={{ fontWeight: 600 }}
                />
              )}
            </Box>

            <Typography variant="body1" paragraph color="text.secondary">
              {product.description}
            </Typography>

            {/* Quantity Selector */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
              <Typography variant="body1">Quantity:</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 1 }}>
                <IconButton onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                  <RemoveIcon />
                </IconButton>
                <TextField
                  value={quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    if (val >= 1 && val <= product.stock) {
                      setQuantity(val);
                    }
                  }}
                  inputProps={{
                    min: 1,
                    max: product.stock,
                    style: { textAlign: 'center', width: 60 },
                  }}
                  variant="standard"
                />
                <IconButton onClick={() => handleQuantityChange(1)} disabled={quantity >= product.stock}>
                  <AddIcon />
                </IconButton>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {product.stock} available
              </Typography>
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Button
                variant="contained"
                size="large"
                fullWidth
                startIcon={<CartIcon />}
                onClick={handleAddToCart}
                sx={{
                  py: 1.5,
                  background: isInCart(product.id) 
                    ? 'linear-gradient(45deg, #4caf50 30%, #45a049 90%)'
                    : 'linear-gradient(45deg, #6366f1 30%, #ec4899 90%)',
                }}
              >
                {isInCart(product.id) ? 'Add More to Cart' : 'Add to Cart'}
              </Button>
              <IconButton
                size="large"
                onClick={() => setIsFavorite(!isFavorite)}
                sx={{
                  border: 1,
                  borderColor: 'divider',
                  color: isFavorite ? 'error.main' : 'text.secondary',
                }}
              >
                {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              </IconButton>
              <IconButton
                size="large"
                sx={{ border: 1, borderColor: 'divider' }}
              >
                <ShareIcon />
              </IconButton>
            </Box>

            {/* Features */}
            <Paper sx={{ p: 2, backgroundColor: 'grey.50' }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <ShippingIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="body2" fontWeight={600}>
                        Free Shipping
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        On orders over $99
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <SecurityIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="body2" fontWeight={600}>
                        Secure Payment
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        100% secure
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <ReturnIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="body2" fontWeight={600}>
                        Easy Returns
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        30 day returns
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>

      {/* Product Details Tabs */}
      <Paper sx={{ mt: 4, p: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="Description" />
          <Tab label="Specifications" />
          <Tab label="Reviews" />
        </Tabs>
        <Divider sx={{ my: 2 }} />
        
        {tabValue === 0 && (
          <Box sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Product Description
            </Typography>
            <Typography variant="body1" paragraph>
              {product.longDescription || product.description}
            </Typography>
          </Box>
        )}
        
        {tabValue === 1 && (
          <Box sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Specifications
            </Typography>
            <Grid container spacing={2}>
              {product.specifications?.map((spec, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Box sx={{ display: 'flex', py: 1 }}>
                    <Typography variant="body2" fontWeight={600} sx={{ minWidth: 120 }}>
                      {spec.name}:
                    </Typography>
                    <Typography variant="body2">
                      {spec.value}
                    </Typography>
                  </Box>
                </Grid>
              )) || (
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    No specifications available
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Box>
        )}
        
        {tabValue === 2 && (
          <Box sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Customer Reviews
            </Typography>
            {reviews.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                No reviews yet. Be the first to review!
              </Typography>
            ) : (
              reviews.map((r, i) => (
                <Box key={i} sx={{ mb: 2, pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Rating value={r.rating} readOnly size="small" />
                  <Typography variant="body2">{r.text}</Typography>
                </Box>
              ))
            )}
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle1" gutterBottom>Write a Review</Typography>
            <Rating value={reviewRating} onChange={(_, v) => setReviewRating(v)} sx={{ mb: 1 }} />
            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder="Share your thoughts about this product..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              sx={{ mb: 1 }}
            />
            <Button
              variant="contained"
              disabled={!reviewText.trim()}
              onClick={() => {
                if (reviewText.trim()) {
                  setReviews([...reviews, { rating: reviewRating, text: reviewText.trim() }]);
                  setReviewText('');
                  setReviewRating(5);
                  toast.success('Review submitted!');
                }
              }}
            >
              Submit Review
            </Button>
          </Box>
        )}
      </Paper>

      {/* Related Products */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          Related Products
        </Typography>
        <Grid container spacing={3}>
          {relatedLoading
            ? [1, 2, 3, 4].map((item) => (
                <Grid item xs={12} sm={6} md={3} key={item}>
                  <ProductCard loading />
                </Grid>
              ))
            : relatedProducts.map((product) => (
                <Grid item xs={12} sm={6} md={3} key={product.id}>
                  <ProductCard product={product} />
                </Grid>
              ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default ProductDetailPage;