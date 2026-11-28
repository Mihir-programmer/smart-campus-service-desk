const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/User');

// POST: /api/users/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already in use" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      password_hash: hashedPassword,
      role: role || 'Student'
    });

    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    console.log("Registration Error:", error);
    res.status(500).json({ error: "Failed to register user" });
  }
});

// POST: /api/users/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.log("Login Error:", error);
    res.status(500).json({ error: "Failed to log in" });
  }
});

// GET: /api/users/technicians - Fetch all technicians for the dropdown
router.get('/technicians', async (req, res) => {
  try {
    const technicians = await User.find({ role: 'Technician' }).select('-password_hash');
    res.status(200).json(technicians);
  } catch (error) {
    console.log("Error fetching technicians:", error);
    res.status(500).json({ error: "Failed to fetch technicians" });
  }
});

module.exports = router;