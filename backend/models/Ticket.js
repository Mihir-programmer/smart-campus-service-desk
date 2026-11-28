const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  
  // EMBEDDED: locations table
  location: {
    building_name: { type: String, required: true },
    room_number: { type: String, default: null } 
  },

  // EMBEDDED: categories table
  category: {
    name: {
      type: String,
      required: true // 🚀 The strict enum array has been completely removed
    },
    description: { type: String } 
  },

  status: { 
    type: String, 
    enum: ['open', 'in_progress', 'resolved', 'closed'], 
    default: 'open' 
  },

  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  
  requester_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },

  technician_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  
  // EMBEDDED: ticket_comments table
  comments: [{
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    comment: { type: String, required: true }, 
    created_at: { type: Date, default: Date.now }
  }]
}, { 
  // This single line replaces the manual dates and the pre('save') function!
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } 
});

module.exports = mongoose.model('Ticket', ticketSchema);