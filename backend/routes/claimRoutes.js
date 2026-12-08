
const express = require('express');
const router = express.Router();

const Claim = require('../models/Claim');
const FoundItem = require('../models/FoundItem');
const User = require('../models/model');

const {
  verifyToken,
  verifyAdmin
} = require('../middleware/authMiddleware');

// SUBMIT CLAIM - LOGIN REQUIRED
router.post('/', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({
        message: 'Only students can submit claims.'
      });
    }

    const { foundItem, reason } = req.body;

    if (!foundItem || !reason) {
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

    const item = await FoundItem.findById(foundItem);

    if (!item) {
      return res.status(404).json({
        message: 'Found item not found'
      });
    }

    const newClaim = new Claim({
      foundItem,
      studentName: user.fullName,
      email: user.email,
      rollNumber: user.rollNumber,
      reason
    });

    await newClaim.save();

    res.status(201).json({
      message: 'Claim submitted successfully!',
      claim: newClaim
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to submit claim',
      error: error.message
    });
  }
});

// GET MY CLAIMS - STUDENT ONLY
router.get('/my', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({
        message: 'Only students can access their claims.'
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: 'Student account not found'
      });
    }

    const claims = await Claim.find({
      email: user.email
    })
      .populate('foundItem')
      .sort({ createdAt: -1 });

    res.status(200).json(claims);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch your claims',
      error: error.message
    });
  }
});

// GET ALL CLAIMS - ADMIN ONLY
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const claims = await Claim.find()
      .populate('foundItem')
      .sort({ createdAt: -1 });

    res.status(200).json(claims);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch claims',
      error: error.message
    });
  }
});

// APPROVE / REJECT CLAIM - ADMIN ONLY
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid claim status'
      });
    }

    const updatedClaim = await Claim.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('foundItem');

    if (!updatedClaim) {
      return res.status(404).json({
        message: 'Claim not found'
      });
    }

    res.status(200).json({
      message: `Claim ${status.toLowerCase()} successfully!`,
      claim: updatedClaim
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to update claim status',
      error: error.message
    });
  }
});

module.exports = router;
