const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');

// POST: Create a new ticket
router.post('/', async (req, res) => {
  try {
    const newTicket = new Ticket(req.body);
    const savedTicket = await newTicket.save();
    res.status(201).json(savedTicket);
  } catch (error) {
    res.status(500).json({ error: "Failed to create ticket", details: error.message });
  }
});

// GET: View a single ticket
router.get('/:id', async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate('requester_id', 'name email')
      .populate('technician_id', 'name email')
      .populate('comments.user_id', 'name role');

    if (!ticket) return res.status(404).json({ error: "Ticket not found" });
    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch ticket" });
  }
});

// GET: Fetch tickets for a specific student
router.get('/student/:userId', async (req, res) => {
  try {
    const tickets = await Ticket.find({ requester_id: req.params.userId })
      .populate('technician_id', 'name')
      .populate('comments.user_id', 'name role');
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch student tickets" });
  }
});

// GET: Fetch tickets assigned to a specific technician
router.get('/technician/:techId', async (req, res) => {
  try {
    const tickets = await Ticket.find({ technician_id: req.params.techId })
      .populate('requester_id', 'name email location')
      .populate('comments.user_id', 'name role');
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch technician tickets" });
  }
});

// PUT: Update a ticket (Assign tech, change status)
router.put('/:id', async (req, res) => {
  try {
    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true } 
    );
    if (!updatedTicket) return res.status(404).json({ error: "Ticket not found" });
    res.status(200).json(updatedTicket);
  } catch (error) {
    res.status(500).json({ error: "Failed to update ticket" });
  }
});

// POST: Add a comment to a ticket
router.post('/:id/comments', async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Ticket not found" });

    ticket.comments.push({
      user_id: req.body.user_id,
      comment: req.body.comment
    });

    const updatedTicket = await ticket.save();
    res.status(201).json(updatedTicket);
  } catch (error) {
    res.status(500).json({ error: "Failed to add comment" });
  }
});

// GET: Fetch dynamic form options directly from Mongoose Schema
router.get('/form/options', (req, res) => {
  try {
    const categories = Ticket.schema.path('category.name').enumValues;
    const priorities = Ticket.schema.path('priority').enumValues;
    
    res.status(200).json({ categories, priorities });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch form options" });
  }
});


module.exports = router;