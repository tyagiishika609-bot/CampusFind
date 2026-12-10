const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/model.js');

dotenv.config({
  path: path.resolve(__dirname, '../.env')
});

// REGISTER API
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, phone, rollNumber, password } = req.body;

    if (!fullName || !email || !phone || !rollNumber || !password) {
      return res.status(400).json({
        message: 'Please fill all fields'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedRollNumber = rollNumber.trim();

    const existingUser = await User.findOne({
      $or: [
        { email: normalizedEmail },
        { rollNumber: normalizedRollNumber }
      ]
    });

    if (existingUser) {
      return res.status(409).json({
        message: 'Email or Roll Number already registered'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: String(phone).trim(),
      rollNumber: normalizedRollNumber,
      password: hashedPassword,
      role: 'student'
    });

    await newUser.save();

    return res.status(201).json({
      message: 'Registration successful!',
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        rollNumber: newUser.rollNumber,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error('Registration Error:', error.message);
    return res.status(500).json({
      message: error.message || 'Registration failed'
    });
  }
});

// LOGIN API
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Please enter email and password'
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: 'JWT secret is missing'
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role || 'student'
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        rollNumber: user.rollNumber,
        role: user.role || 'student'
      }
    });
  } catch (error) {
    console.error('Login Error:', error.message);
    return res.status(500).json({
      message: error.message || 'Login failed'
    });
  }
});

module.exports = router;
