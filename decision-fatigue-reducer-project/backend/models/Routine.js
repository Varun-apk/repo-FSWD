const mongoose = require('mongoose');

const routineSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    food: {
      type: String,
      enum: ['healthy', 'okay', 'unhealthy'],
      required: [true, 'Please select a food option'],
    },
    sleep: {
      type: Number,
      min: 4,
      max: 12,
      required: [true, 'Please add sleep hours'],
    },
    exercise: {
      type: Boolean,
      required: [true, 'Please select exercise status'],
    },
    water: {
      type: String,
      enum: ['2L', '3L', '4L+'],
      required: [true, 'Please select water intake'],
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Routine', routineSchema);
