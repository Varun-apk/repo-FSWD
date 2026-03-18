const Task = require('../models/Task');
const Routine = require('../models/Routine');

// @desc    Get computed insights for logged-in user
// @route   GET /api/insights
// @access  Private
const getInsights = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id });
    const routineData = await Routine.find({ user: req.user._id }).sort({ date: -1 });

    // ─── Priority Calculation (mirrors frontend Insights.jsx) ───
    const calculatePriority = (task) => {
      const deadline = new Date(task.deadline);
      const now = new Date();
      const hoursUntil = (deadline - now) / (1000 * 60 * 60);

      let urgency = 0;
      if (hoursUntil < 24) urgency = 100;
      else if (hoursUntil < 48) urgency = 80;
      else if (hoursUntil < 72) urgency = 60;
      else if (hoursUntil < 168) urgency = 40;
      else urgency = 20;

      const score = (task.importance * 20) * 0.2 + urgency * 0.8;
      return Math.round(score);
    };

    const sortedTasks = tasks
      .filter((task) => !task.completed)
      .map((task) => ({
        ...task.toObject(),
        priority: calculatePriority(task),
      }))
      .sort((a, b) => b.priority - a.priority);

    // ─── Pattern Detection (mirrors frontend Insights.jsx) ───
    const patterns = [];

    // PATTERN 1: High-Frequency Low-Value Tasks
    if (tasks.length >= 5) {
      const tasksByCategory = {};
      tasks.forEach((task) => {
        if (!tasksByCategory[task.category]) {
          tasksByCategory[task.category] = [];
        }
        tasksByCategory[task.category].push(task);
      });

      Object.keys(tasksByCategory).forEach((category) => {
        const categoryTasks = tasksByCategory[category];
        const frequency = categoryTasks.length;
        const avgImportance =
          categoryTasks.reduce((sum, t) => sum + t.importance, 0) / frequency;

        if (frequency >= 5 && avgImportance < 3) {
          patterns.push({
            id: `task-${category}`,
            type: 'HIGH_FREQUENCY_LOW_VALUE',
            icon: '📊',
            category,
            frequency,
            avgImportance: avgImportance.toFixed(1),
            suggestion: `You've logged ${frequency} ${category} tasks but rate them ${avgImportance.toFixed(1)}/5 importance. Consider creating a routine or template for these repetitive tasks.`,
            decisionsEliminated: frequency * 4,
            color: '#f59e0b',
          });
        }
      });
    }

    // PATTERN 2-5: Routine-based patterns (need 7+ entries)
    if (routineData.length >= 7) {
      const recent7Days = routineData.slice(0, 7); // already sorted desc

      // PATTERN 2: Poor Food Habits
      const unhealthyDays = recent7Days.filter((d) => d.food === 'unhealthy').length;
      if (unhealthyDays >= 4) {
        patterns.push({
          id: 'food-pattern',
          type: 'POOR_FOOD_PATTERN',
          icon: '🍽️',
          frequency: unhealthyDays,
          suggestion: `You chose unhealthy food ${unhealthyDays} out of 7 days. Try meal prepping on Sundays to eliminate daily "what to eat" decisions.`,
          decisionsEliminated: 21,
          color: '#ef4444',
        });
      }

      // PATTERN 3: Insufficient Sleep
      const avgSleep = recent7Days.reduce((sum, d) => sum + d.sleep, 0) / 7;
      if (avgSleep < 7) {
        patterns.push({
          id: 'sleep-pattern',
          type: 'POOR_SLEEP_PATTERN',
          icon: '😴',
          avgSleep: avgSleep.toFixed(1),
          frequency: 7,
          suggestion: `Average sleep: ${avgSleep.toFixed(1)} hours. Set a fixed bedtime to eliminate nightly "when to sleep" decisions.`,
          decisionsEliminated: 7,
          color: '#8b5cf6',
        });
      }

      // PATTERN 4: Low Exercise Frequency
      const exerciseDays = recent7Days.filter((d) => d.exercise).length;
      if (exerciseDays <= 2) {
        patterns.push({
          id: 'exercise-pattern',
          type: 'LOW_EXERCISE',
          icon: '💪',
          frequency: exerciseDays,
          suggestion: `Only ${exerciseDays} out of 7 days with exercise. Schedule fixed workout times to build consistency.`,
          decisionsEliminated: 5,
          color: '#10b981',
        });
      }

      // PATTERN 5: Low Water Intake
      const lowWaterDays = recent7Days.filter(
        (d) => d.water === '2L' || !d.water
      ).length;
      if (lowWaterDays >= 5) {
        patterns.push({
          id: 'water-pattern',
          type: 'LOW_HYDRATION',
          icon: '💧',
          frequency: lowWaterDays,
          suggestion: `Low water intake on ${lowWaterDays}/7 days. Keep a water bottle at your desk and set hourly reminders.`,
          decisionsEliminated: 14,
          color: '#06b6d4',
        });
      }
    }

    // PATTERN 6: Evening Task Logging
    if (tasks.length >= 5) {
      const eveningTasks = tasks.filter((task) => {
        if (!task.createdAt) return false;
        const hour = new Date(task.createdAt).getHours();
        return hour >= 18 && hour <= 23;
      });

      if (eveningTasks.length >= 5) {
        patterns.push({
          id: 'evening-fatigue',
          type: 'EVENING_DECISION_FATIGUE',
          icon: '🌙',
          frequency: eveningTasks.length,
          suggestion: `You log ${eveningTasks.length} tasks in the evening when decision-making ability is lowest. Try planning in the morning.`,
          decisionsEliminated: eveningTasks.length,
          color: '#6366f1',
        });
      }
    }

    // PATTERN 7: Task Overload
    const activeTasks = tasks.filter((t) => !t.completed);
    if (activeTasks.length >= 15) {
      patterns.push({
        id: 'task-overload',
        type: 'TASK_OVERLOAD',
        icon: '🚨',
        frequency: activeTasks.length,
        suggestion: `You have ${activeTasks.length} active tasks! Focus on completing 3-5 tasks before adding more.`,
        decisionsEliminated: Math.floor(activeTasks.length / 2),
        color: '#dc2626',
      });
    }

    // ─── Routine Insights ───
    let routineInsights = null;
    if (routineData.length > 0) {
      const recentWeek = routineData.slice(0, 7);

      const healthyDays = recentWeek.filter((d) => d.food === 'healthy').length;
      const foodInsight =
        healthyDays >= 5
          ? `Amazing! You ate healthy ${healthyDays}/7 days! 🎉`
          : `You ate healthy ${healthyDays}/7 days. Try adding more veggies! 🥗`;

      const avgSleep =
        recentWeek.reduce((sum, d) => sum + d.sleep, 0) / recentWeek.length;
      const sleepInsight =
        avgSleep >= 7
          ? `Great sleep! Average: ${avgSleep.toFixed(1)} hours 😴`
          : `Try sleeping more. Average: ${avgSleep.toFixed(1)} hours. Aim for 7-8h! 🌙`;

      const exerciseDays = recentWeek.filter((d) => d.exercise).length;
      const exerciseInsight =
        exerciseDays >= 3
          ? `${exerciseDays}-day exercise streak! Keep it up! 💪`
          : `Only ${exerciseDays} days of exercise. Every bit counts! 🏃`;

      routineInsights = { foodInsight, sleepInsight, exerciseInsight };
    }

    const totalDecisionsEliminated = patterns.reduce(
      (sum, p) => sum + p.decisionsEliminated,
      0
    );

    res.json({
      tasks: sortedTasks,
      taskSummary: {
        total: tasks.length,
        active: activeTasks.length,
        completed: tasks.filter((t) => t.completed).length,
        highPriority: sortedTasks.filter((t) => t.priority >= 80).length,
      },
      patterns,
      totalDecisionsEliminated,
      routineInsights,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getInsights };
