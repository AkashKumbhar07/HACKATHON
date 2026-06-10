import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const GenericPage = ({ title, description }) => {
  const navigate = useNavigate();
  return (
    <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }}>
          {title || 'Page'}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          {description || 'This page is under construction.'}
        </Typography>
        <Button variant="contained" onClick={() => navigate('/')}>
          Back to Home
        </Button>
      </motion.div>
    </Container>
  );
};

export default GenericPage;
