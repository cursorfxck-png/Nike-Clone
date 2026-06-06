const express = require('express');
const router = express.Router();
const supabase = require('../configs/supabase');

// Register/Signup
router.post('/signup', async (req, res) => {
    try {
        const { email, password, name } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        
        // Create user profile
        const { data, error } = await supabase
            .from('user_profiles')
            .insert([{ email, name: name || email }])
            .select()
            .single();
        
        if (error) {
            if (error.code === '23505') {
                return res.status(400).json({ error: 'Email already exists' });
            }
            throw error;
        }
        
        res.status(201).json({ user: data, message: 'User created successfully' });
    } catch (error) {
        console.error('Error during signup:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        
        // Find user
        const { data, error } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('email', email)
            .single();
        
        if (error) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        // Note: In production, verify password hash here
        res.json({ user: data, message: 'Login successful' });
    } catch (error) {
        console.error('Error during login:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Get user profile
router.get('/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        
        const { data, error } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('id', userId)
            .single();
        
        if (error) throw error;
        
        res.json(data);
    } catch (error) {
        console.error('Error fetching user:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Update user profile
router.put('/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const updates = req.body;
        updates.updated_at = new Date();
        
        const { data, error } = await supabase
            .from('user_profiles')
            .update(updates)
            .eq('id', userId)
            .select()
            .single();
        
        if (error) throw error;
        
        res.json(data);
    } catch (error) {
        console.error('Error updating user:', error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
