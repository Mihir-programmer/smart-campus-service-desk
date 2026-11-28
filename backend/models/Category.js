// models/Category.js
const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true, 
        unique: true, // Prevents duplicate categories like two "IT Support" entries
        trim: true
    },
    description: { 
        type: String,
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);