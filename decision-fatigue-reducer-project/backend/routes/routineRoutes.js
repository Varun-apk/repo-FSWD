const express = require('express');
const router = express.Router();
const { getRoutineEntries, createRoutineEntry } = require('../controllers/routineController');
const { protect } = require('../middleware/authMiddleware');

// All routine routes are protected
router.route('/').get(protect, getRoutineEntries).post(protect, createRoutineEntry);

module.exports = router;
