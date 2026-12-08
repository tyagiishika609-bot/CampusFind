
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/model');

router.post('/create', async (req, res) => {
  try {
    const { fullName, email, phone, rollNumber, password, setupKey } = req.body;

    if (!fullName || !email || !phone || !rollNumber || !password || !setupKey) {
      return res.status(400).json({ message: 'Please fill all fields' });
    }

    if (!process.env.ADMIN_SETUP_KEY ||
        setupKey.trim() !== process.env.ADMIN_SETUP_KEY.trim()) {
      return res.status(403).json({ message: 'Invalid admin setup key' });
    }

    const existingAdmin = await User.findOne({ role: 'admin' });

    if (existingAdmin) {
      return res.status(409).json({ message: 'Admin account already exists' });
    }

    let user = await User.findOne({ email: email.toLowerCase() });

    if (user) {
      user.fullName = fullName;
      user.phone = phone;
      user.role = 'admin';
      user.password = await bcrypt.hash(password, 10);
      await user.save();
    } else {
      const existingRoll = await User.findOne({ rollNumber });

      if (existingRoll) {
        return res.status(409).json({ message: 'Roll Number already registered' });
      }

      user = new User({
        fullName,
        email,
        phone,
        rollNumber,
        password: await bcrypt.hash(password, 10),
        role: 'admin'
      });

      await user.save();
    }

    return res.status(201).json({
      message: 'Admin account created successfully!',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Admin Creation Error:', error);
    return res.status(500).json({
      message: 'Failed to create admin account',
      error: error.message
    });
  }
});

module.exports = router;
