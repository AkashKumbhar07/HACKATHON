import React, { useState, useEffect } from 'react';
import { Container, Grid, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/api';

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const response = await getProducts({ size: 50 });
        setProducts(response.data.content || response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
          All Products
        </Typography>
        <Grid container spacing={3}>
          {loading
            ? Array.from(new Array(8)).map((_, i) => (
                <Grid item xs={12} sm={6} md={3} key={i}>
                  <ProductCard loading />
                </Grid>
              ))
            : products.map((product) => (
                <Grid item xs={12} sm={6} md={3} key={product.id}>
                  <ProductCard product={product} />
                </Grid>
              ))}
        </Grid>
        {!loading && products.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">No products found.</Typography>
          </Box>
        )}
      </motion.div>
    </Container>
  );
};

export default ShopPage;
