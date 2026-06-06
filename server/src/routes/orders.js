const express = require('express');
const router = express.Router();
const supabase = require('../configs/supabase');

// Get user orders
router.get('/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        
        const { data, error } = await supabase
            .from('orders')
            .select('*, order_items(*, products(*))')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        res.json(data);
    } catch (error) {
        console.error('Error fetching orders:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Get single order
router.get('/order/:orderId', async (req, res) => {
    try {
        const { orderId } = req.params;
        
        const { data, error } = await supabase
            .from('orders')
            .select('*, order_items(*, products(*))')
            .eq('id', orderId)
            .single();
        
        if (error) throw error;
        
        res.json(data);
    } catch (error) {
        console.error('Error fetching order:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Create order
router.post('/', async (req, res) => {
    try {
        const { userId, totalAmount, items } = req.body;
        
        if (!userId || !totalAmount || !items || items.length === 0) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        
        // Create order
        const { data: orderData, error: orderError } = await supabase
            .from('orders')
            .insert([{ user_id: userId, total_amount: totalAmount, status: 'pending' }])
            .select()
            .single();
        
        if (orderError) throw orderError;
        
        // Create order items
        const orderItems = items.map(item => ({
            order_id: orderData.id,
            product_id: item.productId,
            quantity: item.quantity,
            price: item.price
        }));
        
        const { data: itemsData, error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItems)
            .select();
        
        if (itemsError) throw itemsError;
        
        res.status(201).json({ order: orderData, items: itemsData });
    } catch (error) {
        console.error('Error creating order:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Update order status
router.put('/:orderId', async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;
        
        if (!status) {
            return res.status(400).json({ error: 'status is required' });
        }
        
        const { data, error } = await supabase
            .from('orders')
            .update({ status, updated_at: new Date() })
            .eq('id', orderId)
            .select();
        
        if (error) throw error;
        
        res.json(data[0]);
    } catch (error) {
        console.error('Error updating order:', error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
