import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';

const COLORS = [
  '#6366f1', '#ec4899', '#10b981', '#f59e0b',
  '#f43f5e', '#8b5cf6', '#06b6d4', '#84cc16',
];

const ProductImage = ({ src, alt, sx = {} }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const letter = (alt || '?').charAt(0).toUpperCase();
    const colorIndex = (alt || '').length % COLORS.length;
    const bg = COLORS[colorIndex];

    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: bg,
          color: 'white',
          fontSize: '2rem',
          fontWeight: 'bold',
          userSelect: 'none',
          ...sx,
        }}
      >
        <Typography variant="inherit" sx={{ fontWeight: 'bold', fontSize: 'inherit' }}>
          {letter}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      sx={{
        objectFit: 'cover',
        ...sx,
      }}
    />
  );
};

export default ProductImage;
