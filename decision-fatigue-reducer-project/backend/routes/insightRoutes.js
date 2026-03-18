const express = require('express');
const router = express.Router();
const { getInsights } = require('../controllers/insightsController');
const { protect } = require('../middleware/authMiddleware');

// GET /api/insights (protected)
router.get('/', protect, getInsights);

module.exports = router;
