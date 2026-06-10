import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container, Grid, Paper, Typography, Box, CircularProgress, Button,
} from '@mui/material';
import {
  People, Inventory, ShoppingBag, TrendingUp,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { getAdminDashboard } from '../../services/api';

const StatCard = ({ icon, label, value, color, onClick }) => (
  <Paper
    elevation={2}
    sx={{ p: 3, borderRadius: 2, cursor: onClick ? 'pointer' : 'default', '&:hover': onClick ? { boxShadow: 6 } : {} }}
    onClick={onClick}
  >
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

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminDashboard()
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
        <Typography variant="h4" fontWeight="bold" mb={0.5}>Admin Dashboard</Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          Manage your marketplace — users, products, and orders.
        </Typography>
      </motion.div>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <StatCard icon={<People />} label="Total Users" value={data?.totalUsers || 0} color="#6366f1" onClick={() => navigate('/dashboard/admin/users')} />
          </motion.div>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <StatCard icon={<Inventory />} label="Products" value={data?.totalProducts || 0} color="#10b981" onClick={() => navigate('/dashboard/admin/products')} />
          </motion.div>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <StatCard icon={<ShoppingBag />} label="Orders" value={data?.totalOrders || 0} color="#f59e0b" onClick={() => navigate('/dashboard/admin/orders')} />
          </motion.div>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <StatCard icon={<TrendingUp />} label="Revenue" value={`$${data?.totalRevenue?.toFixed(2) || '0'}`} color="#f43f5e" />
          </motion.div>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Paper elevation={2} sx={{ p: 3, borderRadius: 2, textAlign: 'center' }}>
              <People sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" fontWeight="bold">User Management</Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                {data?.totalBuyers || 0} buyers · {data?.totalSellers || 0} sellers
              </Typography>
              <Button variant="outlined" fullWidth onClick={() => navigate('/dashboard/admin/users')}>
                Manage Users
              </Button>
            </Paper>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Paper elevation={2} sx={{ p: 3, borderRadius: 2, textAlign: 'center' }}>
              <Inventory sx={{ fontSize: 48, color: 'success.main', mb: 2 }} />
              <Typography variant="h6" fontWeight="bold">Product Management</Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                {data?.totalProducts || 0} products across all sellers
              </Typography>
              <Button variant="outlined" fullWidth onClick={() => navigate('/dashboard/admin/products')}>
                Manage Products
              </Button>
            </Paper>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Paper elevation={2} sx={{ p: 3, borderRadius: 2, textAlign: 'center' }}>
              <ShoppingBag sx={{ fontSize: 48, color: 'warning.main', mb: 2 }} />
              <Typography variant="h6" fontWeight="bold">Order Management</Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                {data?.totalOrders || 0} orders to process
              </Typography>
              <Button variant="outlined" fullWidth onClick={() => navigate('/dashboard/admin/orders')}>
                Manage Orders
              </Button>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;
