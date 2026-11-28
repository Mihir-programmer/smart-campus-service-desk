// routes/categoryRoutes.js
const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

// GET: Fetch all categories (Populates your existing categories table)
router.get('/', async (req, res) => {
    try {
        const categories = await Category.find().sort({ createdAt: -1 });
        res.status(200).json(categories);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch categories' });
    }
});

// POST: Create a new category (Fired when you click "+ Create Category")
// POST: Create a new category 
router.post('/', async (req, res) => {
    try {
        const { name, description } = req.body;
        
        if (!name) {
            return res.status(400).json({ error: 'Category name is required' });
        }

        const newCategory = new Category({ name, description });
        await newCategory.save();
        
        res.status(201).json(newCategory);
    } catch (err) {
        console.error("Backend Error Details:", err); // Prints to your VS Code terminal
        
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Category already exists' });
        }
        
        // 🚀 This will now send the exact database error straight to your React toast!
        res.status(500).json({ error: err.message }); 
    }
});

// DELETE: Remove a category (Fired when you click the red "Delete" button)
router.delete('/:id', async (req, res) => {
    try {
        const deletedCategory = await Category.findByIdAndDelete(req.params.id);
        if (!deletedCategory) {
            return res.status(404).json({ error: 'Category not found' });
        }
        res.status(200).json({ message: 'Category deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete category' });
    }
});

module.exports = router;