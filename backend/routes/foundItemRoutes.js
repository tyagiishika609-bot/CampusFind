
const express = require('express');
const router = express.Router();

const FoundItem = require('../models/FoundItem');
const upload = require('../middleware/upload');

const {
  verifyToken,
  verifyAdmin
} = require('../middleware/authMiddleware');

// CREATE FOUND ITEM - STUDENT ONLY
router.post('/', verifyToken, upload.single('image'), async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({
        message: 'Only students can report found items.'
      });
    }

    const {
      itemName,
      category,
      description,
      location,
      dateFound
    } = req.body;

    if (
      !itemName ||
      !category ||
      !description ||
      !location ||
      !dateFound
    ) {
      return res.status(400).json({
        message: 'Please fill all fields'
      });
    }

    const newItem = new FoundItem({
      itemName,
      category,
      description,
      location,
      dateFound,
      image: req.file ? `/uploads/${req.file.filename}` : ''
    });

    await newItem.save();

    res.status(201).json({
      message: 'Found item reported successfully!',
      item: newItem
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to report found item',
      error: error.message
    });
  }
});

// GET ALL FOUND ITEMS - PUBLIC
router.get('/', async (req, res) => {
  try {
    const items = await FoundItem.find().sort({ createdAt: -1 });

    res.status(200).json(items);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch found items',
      error: error.message
    });
  }
});

// MARK ITEM AS RETURNED - ADMIN ONLY
router.put('/:id/return', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const item = await FoundItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: 'Found item not found'
      });
    }

    item.status = 'Returned';

    await item.save();

    res.status(200).json({
      message: 'Item marked as returned successfully!',
      item
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to update item status',
      error: error.message
    });
  }
});

module.exports = router;
