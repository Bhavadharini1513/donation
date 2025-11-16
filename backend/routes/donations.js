const express = require('express');
const Donation = require('../models/Donation');
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');

const router = express.Router();

// Get donations (role-based filtering)
router.get('/', auth, async (req, res) => {
  try {
    let query = {};

    // Filter based on user role
    if (req.user.role === 'donor') {
      query.donorId = req.user._id;
    } else if (req.user.role === 'staff') {
      // Staff can see donations assigned to them or unassigned
      query.$or = [
        { processedBy: req.user._id },
        { processedBy: { $exists: false } }
      ];
    } else if (req.user.role === 'accountant') {
      // Accountant can only see processed donations for financial reporting
      query.status = 'processed';
    }
    // Admin, manager can see all donations

    const donations = await Donation.find(query)
      .populate('donorId', 'name email')
      .populate('processedBy', 'name')
      .sort({ createdAt: -1 });

    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create donation
router.post('/', auth, async (req, res) => {
  try {
    const { amount, currency, description, category } = req.body;

    const donation = new Donation({
      donorId: req.user._id,
      amount,
      currency,
      description,
      category,
    });

    await donation.save();

    await donation.populate('donorId', 'name email');

    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update donation
router.put('/:id', auth, async (req, res) => {
  try {
    const { status, processedBy } = req.body;

    let updateData = {};

    // Only staff+ can update status
    if (status && ['staff', 'manager', 'admin'].includes(req.user.role)) {
      updateData.status = status;
      updateData.processedBy = req.user._id;
    }

    // Admin/manager can assign processedBy
    if (processedBy && ['admin', 'manager'].includes(req.user.role)) {
      updateData.processedBy = processedBy;
    }

    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    )
      .populate('donorId', 'name email')
      .populate('processedBy', 'name');

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete donation (admin/manager only)
router.delete('/:id', auth, rbac(['admin', 'manager']), async (req, res) => {
  try {
    const donation = await Donation.findByIdAndDelete(req.params.id);

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    res.json({ message: 'Donation deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
