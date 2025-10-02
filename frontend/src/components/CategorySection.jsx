import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  Checkroom as ClothingIcon,
  Devices as ElectronicsIcon,
  Home as HomeIcon,
  SportsSoccer as SportsIcon,
  Book as BooksIcon,
  Toys as ToysIcon,
} from '@mui/icons-material';

const CategorySection = ({ categories = [] }) => {
  const navigate = useNavigate();

  const defaultCategories = [
    {
      id: 1,
      name: 'Clothing',
      icon: <ClothingIcon sx={{ fontSize: 40 }} />,
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400',
      color: '#e91e63',
      itemCount: 1250,
    },
    {
      id: 2,
      name: 'Electronics',
      icon: <ElectronicsIcon sx={{ fontSize: 40 }} />,
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
      color: '#2196f3',
      itemCount: 850,
    },
    {
      id: 3,
      name: 'Home & Garden',
      icon: <HomeIcon sx={{ fontSize: 40 }} />,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
      color: '#4caf50',
      itemCount: 650,
    },
    {
      id: 4,
      name: 'Sports',
      icon: <SportsIcon sx={{ fontSize: 40 }} />,
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
      color: '#ff9800',
      itemCount: 450,
    },
    {
      id: 5,
      name: 'Books',
      icon: <BooksIcon sx={{ fontSize: 40 }} />,
      image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400',
      color: '#795548',
      itemCount: 950,
    },
    {
      id: 6,
      name: 'Toys & Games',
      icon: <ToysIcon sx={{ fontSize: 40 }} />,
      image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400',
      color: '#9c27b0',
      itemCount: 550,
    },
  ];

  const displayCategories = categories.length > 0 ? categories : defaultCategories;

  return (
    <Box sx={{ py: 8, backgroundColor: '#f8f9fa' }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              mb: 2,
              background: 'linear-gradient(45deg, #6366f1 30%, #ec4899 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Shop by Category
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Find what you're looking for
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {displayCategories.map((category, index) => (
            <Grid item xs={12} sm={6} md={4} lg={2} key={category.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: 3,
                    '&:hover': {
                      '& .category-overlay': {
                        opacity: 1,
                      },
                      '& .category-image': {
                        transform: 'scale(1.1)',
                      },
                    },
                  }}
                >
                  <CardActionArea
                    onClick={() => navigate(`/shop?category=${category.id}`)}
                    sx={{ height: '100%' }}
                  >
                    <Box sx={{ position: 'relative', paddingTop: '100%' }}>
                      <CardMedia
                        component="img"
                        className="category-image"
                        image={category.image}
                        alt={category.name}
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.3s',
                        }}
                      />
                      <Box
                        className="category-overlay"
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: `linear-gradient(to bottom, transparent 0%, ${category.color}dd 100%)`,
                          opacity: 0.8,
                          transition: 'opacity 0.3s',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'flex-end',
                          p: 2,
                        }}
                      >
                        <Box sx={{ color: 'white', textAlign: 'center' }}>
                          {category.icon}
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, mt: 1 }}
                          >
                            {category.name}
                          </Typography>
                          {category.itemCount && (
                            <Chip
                              label={`${category.itemCount} items`}
                              size="small"
                              sx={{
                                mt: 1,
                                backgroundColor: 'rgba(255,255,255,0.2)',
                                color: 'white',
                              }}
                            />
                          )}
                        </Box>
                      </Box>
                    </Box>
                  </CardActionArea>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CategorySection;