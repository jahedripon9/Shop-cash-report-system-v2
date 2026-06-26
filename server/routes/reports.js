const express = require('express');
const router = express.Router();
const Report = require('../models/Report');

// GET all reports, optional ?from=&to=&search= filters, sorted newest first
router.get('/', async (req, res) => {
  try {
    const { from, to, search } = req.query;
    const query = {};
    if (from || to) {
      query.date = {};
      if (from) query.date.$gte = from;
      if (to) query.date.$lte = to;
    }
    if (search) {
      query.$or = [
        { submittedBy: { $regex: search, $options: 'i' } },
        { date: { $regex: search } },
      ];
    }
    const reports = await Report.find(query).sort({ date: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single report by ID
router.get('/:id', async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ error: 'Report not found' });
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create or replace report for a date (upsert by date)
router.post('/', async (req, res) => {
  try {
    const {
      date, openingBalance, day, night, expenses, extraIncome, submittedBy,
      totalDayCash, totalNightCash, totalExpenses, receiveAmount,
    } = req.body;

    const report = await Report.findOneAndUpdate(
      { date },
      {
        date, openingBalance, day, night, expenses, extraIncome, submittedBy,
        totalDayCash, totalNightCash, totalExpenses, receiveAmount,
        status: 'Closed',
      },
      { upsert: true, new: true, runValidators: true }
    );
    res.status(201).json(report);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE report
router.delete('/:id', async (req, res) => {
  try {
    await Report.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
