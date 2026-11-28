const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/User');
const Ticket = require('../models/Ticket');

// ==========================================
// ADMIN USER MANAGEMENT (/api/admin/users)
// ==========================================

// GET: Fetch all users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password_hash');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// PUT: Update a user (e.g., change role)
router.put('/users/:id', async (req, res) => {
  try {
    const updateData = req.body;
    if (updateData.password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password_hash = await bcrypt.hash(updateData.password, salt);
      delete updateData.password;
    }
    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, { new: true }).select('-password_hash');
    if (!updatedUser) return res.status(404).json({ error: "User not found" });
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: "Failed to update user" });
  }
});

// DELETE: Permanently delete a user
router.delete('/users/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ error: "User not found" });
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user" });
  }
});

// ==========================================
// ADMIN TICKET MANAGEMENT (/api/admin/tickets)
// ==========================================

// GET: Fetch all tickets
router.get('/tickets', async (req, res) => {
  try {
    const tickets = await Ticket.find()
      .populate('requester_id', 'name email')
      .populate('technician_id', 'name email');
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch tickets" });
  }
});

// DELETE: Delete a ticket
router.delete('/tickets/:id', async (req, res) => {
  try {
    const deletedTicket = await Ticket.findByIdAndDelete(req.params.id);
    if (!deletedTicket) return res.status(404).json({ error: "Ticket not found" });
    res.status(200).json({ message: "Ticket deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete ticket" });
  }
});

module.exports = router;