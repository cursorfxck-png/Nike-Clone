const express = require('express');
const router = express.Router();
const supabase = require('../configs/supabase');

// Get user favorites
router.get('/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        
        const { data, error } = await supabase
            .from('favorites')
            .select('product_id, products(*)')
            .eq('user_id', userId);
        
        if (error) throw error;
        
        res.json(data);
    } catch (error) {
        console.error('Error fetching favorites:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Add to favorites
router.post('/', async (req, res) => {
    try {
        const { userId, productId } = req.body;
        
        if (!userId || !productId) {
            return res.status(400).json({ error: 'userId and productId are required' });
        }
        
        const { data, error } = await supabase
            .from('favorites')
            .insert([{ user_id: userId, product_id: productId }])
            .select();
        
        if (error) {
            if (error.code === '23505') {
                return res.status(400).json({ error: 'Product already in favorites' });
            }
            throw error;
        }
        
        res.status(201).json(data[0]);
    } catch (error) {
        console.error('Error adding to favorites:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Remove from favorites
router.delete('/:userId/:productId', async (req, res) => {
    try {
        const { userId, productId } = req.params;
        
        const { error } = await supabase
            .from('favorites')
            .delete()
            .eq('user_id', userId)
            .eq('product_id', productId);
        
        if (error) throw error;
        
        res.json({ message: 'Removed from favorites' });
    } catch (error) {
        console.error('Error removing from favorites:', error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
