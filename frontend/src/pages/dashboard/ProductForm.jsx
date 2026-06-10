import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Container, Paper, Typography, Box, TextField, Button,
  MenuItem, CircularProgress, Grid,
} from '@mui/material';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { getProduct, getCategories, createProduct, updateProductAsSeller } from '../../services/api';

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: '', description: '', price: '', stockQuantity: '', imageUrl: '', category: { id: '' },
  });

  useEffect(() => {
    getCategories().then(res => setCategories(res.data)).catch(() => {});
    if (isEdit) {
      getProduct(id)
        .then(res => {
          const p = res.data;
          setForm({
            name: p.name || '',
            description: p.description || '',
            price: p.price?.toString() || '',
            stockQuantity: p.stockQuantity?.toString() || '',
            imageUrl: p.imageUrl || '',
            category: p.category || { id: '' },
          });
        })
        .catch(() => toast.error('Failed to load product'))
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'categoryId') {
      setForm(f => ({ ...f, category: { id: value } }));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        stockQuantity: parseInt(form.stockQuantity),
        category: categories.find(c => c.id === parseInt(form.category.id)) || null,
      };
      if (isEdit) {
        await updateProductAsSeller(id, payload);
        toast.success('Product updated!');
      } else {
        await createProduct(payload);
        toast.success('Product created!');
      }
      navigate('/dashboard/seller');
    } catch {
      toast.error(isEdit ? 'Failed to update product' : 'Failed to create product');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          <Typography variant="h5" fontWeight="bold" mb={3}>
            {isEdit ? 'Edit Product' : 'Add New Product'}
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField required fullWidth label="Product Name" name="name" value={form.name} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Description" name="description" value={form.description} onChange={handleChange} multiline rows={3} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField required fullWidth label="Price ($)" name="price" type="number" step="0.01" value={form.price} onChange={handleChange} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField required fullWidth label="Stock Quantity" name="stockQuantity" type="number" value={form.stockQuantity} onChange={handleChange} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  select
                  fullWidth
                  label="Category"
                  name="categoryId"
                  value={form.category.id}
                  onChange={handleChange}
                >
                  {categories.map(cat => (
                    <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Image URL" name="imageUrl" value={form.imageUrl} onChange={handleChange} />
              </Grid>
            </Grid>
            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
              <Button variant="outlined" onClick={() => navigate('/dashboard/seller')}>Cancel</Button>
              <Button type="submit" variant="contained" disabled={saving}>
                {saving ? <CircularProgress size={24} /> : (isEdit ? 'Update Product' : 'Create Product')}
              </Button>
            </Box>
          </Box>
        </Paper>
      </motion.div>
    </Container>
  );
};

export default ProductForm;
