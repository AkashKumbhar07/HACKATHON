import React from 'react';
import { Navigate } from 'react-router-dom';
import { CircularProgress, Box } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

const DashboardRedirect = () => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  switch (user?.role) {
    case 'SELLER': return <Navigate to="/dashboard/seller" replace />;
    case 'ADMIN': return <Navigate to="/dashboard/admin" replace />;
    default: return <Navigate to="/dashboard/buyer" replace />;
  }
};

export default DashboardRedirect;
