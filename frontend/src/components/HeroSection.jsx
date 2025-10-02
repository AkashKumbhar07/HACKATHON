import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  ShoppingBag as ShoppingBagIcon,
  TrendingUp as TrendingIcon,
  LocalShipping as ShippingIcon,
  Security as SecurityIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const HeroSection = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const heroSlides = [
    {
      title: 'Summer Collection 2025',
      subtitle: 'Discover the latest trends',
      description: 'Up to 50% off on selected items',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      title: 'New Electronics',
      subtitle: 'Latest gadgets and tech',
      description: 'Free shipping on orders over $99',
      image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1600',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      title: 'Fashion Forward',
      subtitle: 'Be unique, be yourself',
      description: 'New arrivals every week',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
  ];

  const features = [
    {
      icon: <ShippingIcon sx={{ fontSize: 40 }} />,
      title: 'Free Shipping',
      description: 'On orders over $99',
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      title: 'Secure Payment',
      description: '100% secure transactions',
    },
    {
      icon: <TrendingIcon sx={{ fontSize: 40 }} />,
      title: 'Best Prices',
      description: 'Guaranteed best deals',
    },
  ];

  return (
    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
      {/* Hero Carousel */}
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={!isMobile}
        modules={[Autoplay, Pagination, Navigation]}
        style={{ height: isMobile ? '400px' : '600px' }}
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={index}>
            <Box
              sx={{
                height: '100%',
                position: 'relative',
                backgroundImage: `url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'rgba(0,0,0,0.4)',
                },
              }}
            >
              <Container
                maxWidth="xl"
                sx={{
                  height: '100%',
                  position: 'relative',
                  zIndex: 1,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Grid container spacing={4}>
                  <Grid item xs={12} md={6}>
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      <Typography
                        variant="overline"
                        sx={{
                          color: 'white',
                          fontSize: '1rem',
                          letterSpacing: 2,
                          mb: 1,
                        }}
                      >
                        {slide.subtitle}
                      </Typography>
                      <Typography
                        variant={isMobile ? 'h3' : 'h2'}
                        sx={{
                          color: 'white',
                          fontWeight: 800,
                          mb: 2,
                          textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                        }}
                      >
                        {slide.title}
                      </Typography>
                      <Typography
                        variant="h6"
                        sx={{
                          color: 'white',
                          mb: 4,
                          opacity: 0.95,
                        }}
                      >
                        {slide.description}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                        <Button
                          variant="contained"
                          size="large"
                          startIcon={<ShoppingBagIcon />}
                          onClick={() => navigate('/shop')}
                          sx={{
                            background: slide.gradient,
                            px: 4,
                            py: 1.5,
                            fontSize: '1.1rem',
                            '&:hover': {
                              transform: 'scale(1.05)',
                            },
                          }}
                        >
                          Shop Now
                        </Button>
                        <Button
                          variant="outlined"
                          size="large"
                          onClick={() => navigate('/categories')}
                          sx={{
                            color: 'white',
                            borderColor: 'white',
                            px: 4,
                            py: 1.5,
                            fontSize: '1.1rem',
                            '&:hover': {
                              borderColor: 'white',
                              backgroundColor: 'rgba(255,255,255,0.1)',
                            },
                          }}
                        >
                          View Categories
                        </Button>
                      </Box>
                    </motion.div>
                  </Grid>
                </Grid>
              </Container>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Features Section */}
      <Box
        sx={{
          py: 6,
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 3,
                      borderRadius: 2,
                      backgroundColor: 'white',
                      boxShadow: 2,
                      height: '100%',
                      transition: 'transform 0.3s',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: 4,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        color: 'primary.main',
                        mb: 2,
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                        {feature.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {feature.description}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default HeroSection;