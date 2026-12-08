
const express = require('express');
const router = express.Router();

const LostItem = require('../models/LostItem');
const User = require('../models/model');
const upload = require('../middleware/upload');

const {
  verifyToken,
  verifyAdmin
} = require('../middleware/authMiddleware');

// CREATE LOST ITEM - LOGIN REQUIRED
router.post('/', verifyToken, upload.single('image'), async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({
        message: 'Only students can report lost items.'
      });
    }

    const {
      itemName,
      category,
      description,
      location,
      dateLost
    } = req.body;

    if (
      !itemName ||
      !category ||
      !description ||
      !location ||
      !dateLost
    ) {
      return res.status(400).json({
        message: 'Please fill all fields'
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: 'Student account not found'
      });
    }

    const newItem = new LostItem({
      itemName,
      category,
      description,
      location,
      dateLost,
      contactName: user.fullName,
      contactEmail: user.email,
      image: req.file ? `/uploads/${req.file.filename}` : ''
    });

    await newItem.save();

    res.status(201).json({
      message: 'Lost item reported successfully!',
      item: newItem
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to report lost item',
      error: error.message
    });
  }
});

// GET ALL LOST ITEMS - PUBLIC
router.get('/', async (req, res) => {
  try {
    const items = await LostItem.find().sort({ createdAt: -1 });

    res.status(200).json(items);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch lost items',
      error: error.message
    });
  }
});

// MARK LOST ITEM AS RESOLVED - ADMIN ONLY
router.put('/:id/resolve', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: 'Lost item not found'
      });
    }

    item.status = 'Resolved';

    await item.save();

    res.status(200).json({
      message: 'Lost item marked as resolved successfully!',
      item
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to resolve lost item',
      error: error.message
    });
  }
});

module.exports = router;
