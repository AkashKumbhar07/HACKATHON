import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Chip,
  Paper,
  Skeleton,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  TextField,
  Drawer,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  FilterList as FilterIcon,
  Sort as SortIcon,
  TrendingUp as TrendingIcon,
  LocalOffer as OfferIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import { getProducts, getCategories } from '../services/api';

const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: 1000,
    sortBy: 'newest',
  });
  const [filterDrawer, setFilterDrawer] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [page, filters]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await getProducts({
        page,
        limit: 12,
        ...filters,
      });
      setProducts(response.data.products);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const FilterSection = () => (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        Filters
      </Typography>
      
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Category</InputLabel>
        <Select
          value={filters.category}
          label="Category"
          onChange={(e) => handleFilterChange('category', e.target.value)}
        >
          <MenuItem value="">All Categories</MenuItem>
          {categories.map((cat) => (
            <MenuItem key={cat.id} value={cat.id}>
              {cat.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Typography gutterBottom>Price Range</Typography>
      <Slider
        value={[filters.minPrice, filters.maxPrice]}
        onChange={(e, newValue) => {
          handleFilterChange('minPrice', newValue[0]);
          handleFilterChange('maxPrice', newValue[1]);
        }}
        valueLabelDisplay="auto"
        min={0}
        max={1000}
        sx={{ mb: 3 }}
      />
      
      <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
        <TextField
          label="Min"
          type="number"
          value={filters.minPrice}
          onChange={(e) => handleFilterChange('minPrice', e.target.value)}
          size="small"
          fullWidth
        />
        <TextField
          label="Max"
          type="number"
          value={filters.maxPrice}
          onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
          size="small"
          fullWidth
        />
      </Box>

      <FormControl fullWidth>
        <InputLabel>Sort By</InputLabel>
        <Select
          value={filters.sortBy}
          label="Sort By"
          onChange={(e) => handleFilterChange('sortBy', e.target.value)}
        >
          <MenuItem value="newest">Newest</MenuItem>
          <MenuItem value="price_low">Price: Low to High</MenuItem>
          <MenuItem value="price_high">Price: High to Low</MenuItem>
          <MenuItem value="rating">Best Rating</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );

  const FeaturedBanner = () => (
    <Paper
      sx={{
        p: 4,
        mb: 4,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderRadius: 3,
      }}
    >
      <Grid container spacing={3} alignItems="center">
        <Grid item xs={12} md={8}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Special Offers This Week
          </Typography>
          <Typography variant="h6" sx={{ mb: 2, opacity: 0.9 }}>
            Get up to 50% off on selected items
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Chip
              icon={<OfferIcon />}
              label="Free Shipping"
              sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
            />
            <Chip
              icon={<StarIcon />}
              label="Premium Quality"
              sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
            />
            <Chip
              icon={<TrendingIcon />}
              label="Trending Now"
              sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
            />
          </Box>
        </Grid>
        <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
          <Button
            variant="contained"
            size="large"
            sx={{
              bgcolor: 'white',
              color: 'primary.main',
              '&:hover': { bgcolor: 'grey.100' },
            }}
          >
            Shop Now
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );

  return (
    <>
      <HeroSection />
      <CategorySection categories={categories} />
      
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
            Featured Products
          </Typography>
          
          <FeaturedBanner />

          <Grid container spacing={3}>
            {!isMobile && (
              <Grid item xs={12} md={3}>
                <Paper sx={{ position: 'sticky', top: 80 }}>
                  <FilterSection />
                </Paper>
              </Grid>
            )}

            <Grid item xs={12} md={isMobile ? 12 : 9}>
              {isMobile && (
                <Box sx={{ mb: 2, display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    startIcon={<FilterIcon />}
                    onClick={() => setFilterDrawer(true)}
                  >
                    Filters
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<SortIcon />}
                  >
                    Sort
                  </Button>
                </Box>
              )}

              <Grid container spacing={3}>
                <AnimatePresence>
                  {loading
                    ? Array.from(new Array(12)).map((_, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                          <ProductCard loading />
                        </Grid>
                      ))
                    : products.map((product) => (
                        <Grid item xs={12} sm={6} md={4} key={product.id}>
                          <ProductCard product={product} />
                        </Grid>
                      ))}
                </AnimatePresence>
              </Grid>

              {totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={(e, value) => setPage(value)}
                    color="primary"
                    size="large"
                  />
                </Box>
              )}
            </Grid>
          </Grid>
        </motion.div>
      </Container>

      <Drawer
        anchor="left"
        open={filterDrawer}
        onClose={() => setFilterDrawer(false)}
      >
        <Box sx={{ width: 280 }}>
          <FilterSection />
        </Box>
      </Drawer>
    </>
  );
};

export default HomePage;