const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Please add a task name'],
      trim: true,
    },
    deadline: {
      type: Date,
      required: [true, 'Please add a deadline'],
    },
    category: {
      type: String,
      enum: ['Work', 'Study', 'Personal', 'Health', 'Other'],
      default: 'Work',
    },
    importance: {
      type: Number,
      min: 1,
      max: 5,
      default: 3,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Task', taskSchema);
