import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container, Grid, Paper, Typography, Box, Card, CardContent,
  CardActionArea, Chip, CircularProgress, Button,
  List, ListItem, ListItemText, Divider,
} from '@mui/material';
import {
  ShoppingBag, LocalShipping, Favorite, TrendingUp,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { getBuyerDashboard } from '../../services/api';
import ProductImage from '../../components/ProductImage';

const StatCard = ({ icon, label, value, color }) => (
  <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: `${color}15`, color }}>
        {icon}
      </Box>
      <Box>
        <Typography variant="h4" fontWeight="bold">{value}</Typography>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
      </Box>
    </Box>
  </Paper>
);

const BuyerDashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBuyerDashboard()
      .then(res => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <Typography variant="h4" fontWeight="bold" mb={0.5}>My Dashboard</Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          Welcome back! Here's your shopping overview.
        </Typography>
      </motion.div>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={4}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <StatCard icon={<ShoppingBag />} label="Total Orders" value={data?.orderCount || 0} color="#6366f1" />
          </motion.div>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <StatCard icon={<TrendingUp />} label="Total Spent" value={`$${data?.totalSpent?.toFixed(2) || '0.00'}`} color="#10b981" />
          </motion.div>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <StatCard icon={<Favorite />} label="Wishlist" value={data?.wishlistCount || 0} color="#f43f5e" />
          </motion.div>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" fontWeight="bold">Recent Orders</Typography>
                <Button size="small" onClick={() => navigate('/orders')}>View All</Button>
              </Box>
              {data?.recentOrders?.length > 0 ? (
                <List disablePadding>
                  {data.recentOrders.map((order, i) => (
                    <React.Fragment key={order.id}>
                      {i > 0 && <Divider />}
                      <ListItem button onClick={() => navigate(`/order/${order.id}`)}>
                        <ListItemText
                          primary={`Order #${order.id}`}
                          secondary={new Date(order.orderDate).toLocaleDateString()}
                        />
                        <Chip
                          label={order.status}
                          size="small"
                          color={order.status === 'DELIVERED' ? 'success' : order.status === 'CANCELLED' ? 'error' : 'warning'}
                          sx={{ mr: 2 }}
                        />
                        <Typography variant="body2" fontWeight="bold">${order.total?.toFixed(2)}</Typography>
                      </ListItem>
                    </React.Fragment>
                  ))}
                </List>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <LocalShipping sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                  <Typography color="text.secondary">No orders yet</Typography>
                  <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate('/shop')}>Start Shopping</Button>
                </Box>
              )}
            </Paper>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={5}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" fontWeight="bold" mb={2}>Recommended For You</Typography>
              {data?.recommendedProducts?.length > 0 ? (
                <Grid container spacing={2}>
                  {data.recommendedProducts.slice(0, 4).map(product => (
                    <Grid item xs={6} key={product.id}>
                      <Card elevation={1} sx={{ height: '100%' }}>
                        <CardActionArea onClick={() => navigate(`/product/${product.id}`)}>
                          <ProductImage
                            src={product.imageUrl}
                            alt={product.name}
                            sx={{ width: '100%', height: 100 }}
                          />
                          <CardContent sx={{ p: 1.5 }}>
                            <Typography variant="body2" fontWeight="medium" noWrap>
                              {product.name}
                            </Typography>
                            <Typography variant="body2" color="primary" fontWeight="bold">
                              ${product.price?.toFixed(2)}
                            </Typography>
                          </CardContent>
                        </CardActionArea>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography color="text.secondary">Browse products to get recommendations</Typography>
                  <Button variant="outlined" sx={{ mt: 2 }} onClick={() => navigate('/shop')}>Browse Shop</Button>
                </Box>
              )}
            </Paper>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default BuyerDashboard;
