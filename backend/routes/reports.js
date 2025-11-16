const express = require('express');
const Donation = require('../models/Donation');
const User = require('../models/User');
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');

const router = express.Router();

// Get financial reports (accountant/manager/admin)
router.get('/financial', auth, rbac(['accountant', 'manager', 'admin']), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let matchQuery = { status: 'processed' };

    if (startDate && endDate) {
      matchQuery.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const reports = await Donation.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            currency: '$currency'
          },
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          period: {
            $concat: [
              { $toString: '$_id.year' },
              '-',
              { $toString: '$_id.month' }
            ]
          },
          currency: '$_id.currency',
          totalAmount: 1,
          count: 1
        }
      },
      { $sort: { period: -1 } }
    ]);

    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get donation reports (manager/admin)
router.get('/donations', auth, rbac(['manager', 'admin']), async (req, res) => {
  try {
    const { category, status } = req.query;

    let matchQuery = {};

    if (category) matchQuery.category = category;
    if (status) matchQuery.status = status;

    const reports = await Donation.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: '$category',
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 },
          statuses: {
            $push: '$status'
          }
        }
      },
      {
        $project: {
          category: '$_id',
          totalAmount: 1,
          count: 1,
          statusBreakdown: {
            pending: {
              $size: {
                $filter: {
                  input: '$statuses',
                  cond: { $eq: ['$$this', 'pending'] }
                }
              }
            },
            received: {
              $size: {
                $filter: {
                  input: '$statuses',
                  cond: { $eq: ['$$this', 'received'] }
                }
              }
            },
            processed: {
              $size: {
                $filter: {
                  input: '$statuses',
                  cond: { $eq: ['$$this', 'processed'] }
                }
              }
            }
          }
        }
      }
    ]);

    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get donor demographics (manager/admin)
router.get('/donors', auth, rbac(['manager', 'admin']), async (req, res) => {
  try {
    const donorStats = await Donation.aggregate([
      {
        $group: {
          _id: '$donorId',
          totalDonations: { $sum: 1 },
          totalAmount: { $sum: '$amount' },
          lastDonation: { $max: '$createdAt' }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'donor'
        }
      },
      { $unwind: '$donor' },
      {
        $project: {
          name: '$donor.name',
          email: '$donor.email',
          totalDonations: 1,
          totalAmount: 1,
          lastDonation: 1
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);

    res.json(donorStats);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
