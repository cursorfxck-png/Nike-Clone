const express = require('express');
const router = express.Router();
const supabase = require('../configs/supabase');

// Get all products with optional filters
router.get('/', async (req, res) => {
    try {
        const { category, brand, sort } = req.query;
        
        let query = supabase.from('products').select('*');
        
        if (category) {
            query = query.eq('category', category);
        }
        if (brand) {
            query = query.eq('brand', brand);
        }
        
        let { data, error } = await query;
        
        if (error) throw error;
        
        // Sort if requested
        if (sort === 'price_asc') {
            data = data.sort((a, b) => a.price - b.price);
        } else if (sort === 'price_desc') {
            data = data.sort((a, b) => b.price - a.price);
        } else if (sort === 'rating') {
            data = data.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        }
        
        res.json(data);
    } catch (error) {
        console.error('Error fetching products:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Get single product by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        
        res.json(data);
    } catch (error) {
        console.error('Error fetching product:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Create product (admin only)
router.post('/', async (req, res) => {
    try {
        const { name, price, description, category, image_url, brand, color, size, stock_quantity } = req.body;
        
        if (!name || !price || !category) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        
        const { data, error } = await supabase
            .from('products')
            .insert([
                {
                    name,
                    price,
                    description,
                    category,
                    image_url,
                    brand,
                    color,
                    size,
                    stock_quantity: stock_quantity || 0
                }
            ])
            .select();
        
        if (error) throw error;
        
        res.status(201).json(data[0]);
    } catch (error) {
        console.error('Error creating product:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Update product (admin only)
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        
        const { data, error } = await supabase
            .from('products')
            .update(updates)
            .eq('id', id)
            .select();
        
        if (error) throw error;
        
        res.json(data[0]);
    } catch (error) {
        console.error('Error updating product:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Delete product (admin only)
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting product:', error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
