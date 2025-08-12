const express = require('express');
const Reading = require('../models/Reading');

const router = express.Router();

// GET /api/data -> last 20 readings in reverse chronological order
router.get('/', async (req, res) => {
  try {
    const readings = await Reading.find({})
      .sort({ timestamp: -1 })
      .limit(20)
      .lean();

    res.json({ data: readings });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

module.exports = router;