import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Avatar,
  Box,
  Tabs,
  Tab,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
  CircularProgress,
  Chip,
  Card,
  CardContent,
  CardActions,
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Security as SecurityIcon,
  ShoppingBag as OrdersIcon,
  Favorite as FavoriteIcon,
  CreditCard as PaymentIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { updateProfile, getOrders } from '../services/api';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const displayName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : '';

  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    address: user?.address || '',
    city: user?.city || '',
    country: user?.country || '',
  });

  const handleEdit = () => {
    setEditing(true);
  };

  useEffect(() => {
    if (tabValue === 2) {
      (async () => {
        setOrdersLoading(true);
        try {
          const response = await getOrders({ page: 0, size: 20 });
          const data = response.data;
          setOrders((data.content || []).map(o => ({
            id: o.id,
            date: o.orderDate,
            status: o.status || 'PENDING',
            total: o.total,
          })));
        } catch {
          // ignore
        } finally {
          setOrdersLoading(false);
        }
      })();
    }
  }, [tabValue]);

  const handleCancel = () => {
    setEditing(false);
    setProfileData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phoneNumber: user?.phoneNumber || '',
      address: user?.address || '',
      city: user?.city || '',
      country: user?.country || '',
    });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await updateProfile(user.id, {
        firstName: profileData.firstName,
        lastName: profileData.lastName,
        email: profileData.email,
        phoneNumber: profileData.phoneNumber,
        address: profileData.address,
        city: profileData.city,
        country: profileData.country,
      });
      updateUser(response.data);
      setEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
        My Profile
      </Typography>

      <Grid container spacing={3}>
        {/* Sidebar */}
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                margin: '0 auto',
                mb: 2,
                bgcolor: 'primary.main',
                fontSize: '3rem',
              }}
            >
              {displayName.charAt(0).toUpperCase()}
            </Avatar>
            <Typography variant="h6" gutterBottom>
              {displayName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user?.email}
            </Typography>
            
            <Divider sx={{ my: 2 }} />
            
            <List>
              <ListItem button onClick={() => setTabValue(0)}>
                <ListItemIcon>
                  <PersonIcon />
                </ListItemIcon>
                <ListItemText primary="Profile" />
              </ListItem>
              <ListItem button onClick={() => setTabValue(1)}>
                <ListItemIcon>
                  <SecurityIcon />
                </ListItemIcon>
                <ListItemText primary="Security" />
              </ListItem>
              <ListItem button onClick={() => setTabValue(2)}>
                <ListItemIcon>
                  <OrdersIcon />
                </ListItemIcon>
                <ListItemText primary="Orders" />
              </ListItem>
              <ListItem button onClick={() => setTabValue(3)}>
                <ListItemIcon>
                  <FavoriteIcon />
                </ListItemIcon>
                <ListItemText primary="Wishlist" />
              </ListItem>
            </List>
          </Paper>
        </Grid>

        {/* Main Content */}
        <Grid item xs={12} md={9}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Paper sx={{ p: 4 }}>
              <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
                  <Tab label="Profile Information" />
                  <Tab label="Security" />
                  <Tab label="Order History" />
                  <Tab label="Wishlist" />
                </Tabs>
              </Box>

              {tabValue === 0 && (
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                    <Typography variant="h6">Personal Information</Typography>
                    {!editing ? (
                      <Button startIcon={<EditIcon />} onClick={handleEdit}>
                        Edit
                      </Button>
                    ) : (
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          startIcon={<CancelIcon />}
                          onClick={handleCancel}
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="contained"
                          startIcon={<SaveIcon />}
                          onClick={handleSave}
                          disabled={loading}
                        >
                          {loading ? <CircularProgress size={24} /> : 'Save'}
                        </Button>
                      </Box>
                    )}
                  </Box>

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="First Name"
                        name="firstName"
                        value={profileData.firstName}
                        onChange={handleChange}
                        disabled={!editing}
                        InputProps={{
                          startAdornment: <PersonIcon sx={{ mr: 1, color: 'action.active' }} />,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Last Name"
                        name="lastName"
                        value={profileData.lastName}
                        onChange={handleChange}
                        disabled={!editing}
                        InputProps={{
                          startAdornment: <PersonIcon sx={{ mr: 1, color: 'action.active' }} />,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        value={profileData.email}
                        onChange={handleChange}
                        disabled={!editing}
                        InputProps={{
                          startAdornment: <EmailIcon sx={{ mr: 1, color: 'action.active' }} />,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Phone"
                        name="phoneNumber"
                        value={profileData.phoneNumber}
                        onChange={handleChange}
                        disabled={!editing}
                        InputProps={{
                          startAdornment: <PhoneIcon sx={{ mr: 1, color: 'action.active' }} />,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="City"
                        name="city"
                        value={profileData.city}
                        onChange={handleChange}
                        disabled={!editing}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Address"
                        name="address"
                        value={profileData.address}
                        onChange={handleChange}
                        disabled={!editing}
                        multiline
                        rows={2}
                        InputProps={{
                          startAdornment: <LocationIcon sx={{ mr: 1, color: 'action.active' }} />,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Country"
                        name="country"
                        value={profileData.country}
                        onChange={handleChange}
                        disabled={!editing}
                      />
                    </Grid>
                  </Grid>
                </Box>
              )}

              {tabValue === 1 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Security Settings
                  </Typography>
                  <Alert severity="info" sx={{ mb: 2 }}>
                    Keep your account secure by regularly updating your password.
                  </Alert>
                  <Grid container spacing={2} maxWidth={400}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Current Password"
                        type="password"
                        value={passwordData.currentPassword}
                        onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="New Password"
                        type="password"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Confirm New Password"
                        type="password"
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        variant="contained"
                        disabled={passwordLoading}
                        onClick={async () => {
                          if (passwordData.newPassword !== passwordData.confirmPassword) {
                            toast.error('Passwords do not match');
                            return;
                          }
                          if (passwordData.newPassword.length < 6) {
                            toast.error('Password must be at least 6 characters');
                            return;
                          }
                          setPasswordLoading(true);
                          try {
                            await updateProfile(user.id, { password: passwordData.newPassword });
                            toast.success('Password updated successfully');
                            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                          } catch {
                            toast.error('Failed to update password');
                          } finally {
                            setPasswordLoading(false);
                          }
                        }}
                      >
                        {passwordLoading ? <CircularProgress size={24} /> : 'Update Password'}
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              )}

              {tabValue === 2 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Order History
                  </Typography>
                  {ordersLoading ? (
                    <CircularProgress />
                  ) : orders.length === 0 ? (
                    <Alert severity="info">You haven't placed any orders yet.</Alert>
                  ) : (
                    orders.map((order) => (
                      <Card key={order.id} sx={{ mb: 2 }}>
                        <CardContent>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="subtitle1" fontWeight={600}>
                              Order #{order.id}
                            </Typography>
                            <Chip label={order.status} size="small" color={order.status === 'CANCELLED' ? 'error' : 'primary'} />
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            {new Date(order.date).toLocaleDateString()} — ${order.total?.toFixed(2)}
                          </Typography>
                        </CardContent>
                        <CardActions>
                          <Button size="small" onClick={() => navigate(`/order/${order.id}`)}>
                            View Details
                          </Button>
                        </CardActions>
                      </Card>
                    ))
                  )}
                </Box>
              )}

              {tabValue === 3 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    My Wishlist
                  </Typography>
                  {wishlist.length === 0 ? (
                    <Alert severity="info">Your wishlist is empty.</Alert>
                  ) : (
                    <List>
                      {wishlist.map((item, i) => (
                        <ListItem key={i} divider>
                          <ListItemText primary={item.name || `Item ${i + 1}`} />
                          <Button size="small" color="error" onClick={() => setWishlist(wishlist.filter((_, j) => j !== i))}>
                            Remove
                          </Button>
                        </ListItem>
                      ))}
                    </List>
                  )}
                </Box>
              )}
            </Paper>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProfilePage;