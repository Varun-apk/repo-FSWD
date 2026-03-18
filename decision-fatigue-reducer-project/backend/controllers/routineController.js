const Routine = require('../models/Routine');

// @desc    Get all routine entries for logged-in user
// @route   GET /api/routine
// @access  Private
const getRoutineEntries = async (req, res) => {
  try {
    const entries = await Routine.find({ user: req.user._id }).sort({ date: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new routine entry
// @route   POST /api/routine
// @access  Private
const createRoutineEntry = async (req, res) => {
  try {
    const { food, sleep, exercise, water } = req.body;

    if (!food || sleep === undefined || exercise === undefined || !water) {
      return res.status(400).json({ message: 'Please fill all routine fields' });
    }

    const entry = await Routine.create({
      user: req.user._id,
      food,
      sleep,
      exercise,
      water,
      date: new Date(),
    });

    res.status(201).json(entry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRoutineEntries, createRoutineEntry };
