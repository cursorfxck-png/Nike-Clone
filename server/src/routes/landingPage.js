const express = require('express');
const router = express.Router();
const supabase = require('../configs/supabase');

// Get all landing page sections
router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('landing_pages')
            .select('*')
            .eq('is_active', true)
            .order('display_order', { ascending: true });
        
        if (error) throw error;
        
        res.json(data);
    } catch (error) {
        console.error('Error fetching landing pages:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Get section by name
router.get('/section/:name', async (req, res) => {
    try {
        const { name } = req.params;
        
        const { data, error } = await supabase
            .from('landing_pages')
            .select('*')
            .eq('section_name', name)
            .single();
        
        if (error) throw error;
        
        res.json(data);
    } catch (error) {
        console.error('Error fetching section:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Create landing page section (admin only)
router.post('/', async (req, res) => {
    try {
        const { section_name, title, description, image_url, background_color, text_color, button_text, button_link, display_order } = req.body;
        
        if (!section_name) {
            return res.status(400).json({ error: 'section_name is required' });
        }
        
        const { data, error } = await supabase
            .from('landing_pages')
            .insert([
                {
                    section_name,
                    title,
                    description,
                    image_url,
                    background_color,
                    text_color,
                    button_text,
                    button_link,
                    display_order: display_order || 0,
                    is_active: true
                }
            ])
            .select();
        
        if (error) throw error;
        
        res.status(201).json(data[0]);
    } catch (error) {
        console.error('Error creating landing page section:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Update landing page section (admin only)
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        updates.updated_at = new Date();
        
        const { data, error } = await supabase
            .from('landing_pages')
            .update(updates)
            .eq('id', id)
            .select();
        
        if (error) throw error;
        
        res.json(data[0]);
    } catch (error) {
        console.error('Error updating landing page section:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// Delete landing page section (admin only)
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const { error } = await supabase
            .from('landing_pages')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        
        res.json({ message: 'Landing page section deleted successfully' });
    } catch (error) {
        console.error('Error deleting landing page section:', error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
