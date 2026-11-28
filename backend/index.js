require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Routers
const userRoutes = require('./routes/userRoutes');
const ticketRoutes = require('./routes/ticketRoutes');
const adminRoutes = require('./routes/adminRoutes');
// Inside server.js, where your other routes are defined:
const categoryRoutes = require('./routes/categoryRoutes');



const app = express();

// ==========================================
// Middleware
// ==========================================
app.use(cors()); 
app.use(express.json()); 

// ==========================================
// Database Connection
// ==========================================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB Successfully'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

// ==========================================
// ROUTE REGISTRATION
// ==========================================
app.use('/api/users', userRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/admin', adminRoutes);
// Mount the route
app.use('/api/categories', categoryRoutes);
// ==========================================
// SERVER INITIALIZATION
// ==========================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});