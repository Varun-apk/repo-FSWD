import { useState, useEffect } from 'react';
import './Insights.css';

const Insights = ({ tasks, routineData, onMarkComplete, darkMode }) => {
  const [viewMode, setViewMode] = useState('list');
  const [detectedPatterns, setDetectedPatterns] = useState([]);

  // Calendar state
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  // Detect patterns whenever tasks or routineData changes
  useEffect(() => {
    const patterns = detectPatterns(tasks, routineData);
    setDetectedPatterns(patterns);
  }, [tasks, routineData]);

  // PATTERN DETECTION ALGORITHM
  function detectPatterns(tasks, routineData) {
    const patterns = [];

    // PATTERN 1: High-Frequency Low-Value Tasks
    if (tasks.length >= 5) {
      const tasksByCategory = {};
      
      tasks.forEach(task => {
        if (!tasksByCategory[task.category]) {
          tasksByCategory[task.category] = [];
        }
        tasksByCategory[task.category].push(task);
      });

      Object.keys(tasksByCategory).forEach(category => {
        const categoryTasks = tasksByCategory[category];
        const frequency = categoryTasks.length;
        const avgImportance = categoryTasks.reduce((sum, t) => 
          sum + t.importance, 0) / frequency;

        if (frequency >= 5 && avgImportance < 3) {
          patterns.push({
            id: `task-${category}`,
            type: 'HIGH_FREQUENCY_LOW_VALUE',
            icon: '📊',
            category: category,
            frequency: frequency,
            avgImportance: avgImportance.toFixed(1),
            suggestion: `You've logged ${frequency} ${category} tasks but rate them ${avgImportance.toFixed(1)}/5 importance. Consider creating a routine or template for these repetitive tasks.`,
            decisionsEliminated: frequency * 4,
            color: '#f59e0b'
          });
        }
      });
    }

    // PATTERN 2: Poor Food Habits (if 7+ days logged)
    if (routineData.length >= 7) {
      const recent7Days = routineData.slice(-7);
      
      const unhealthyDays = recent7Days.filter(d => 
        d.food === 'unhealthy').length;
      
      if (unhealthyDays >= 4) {
        patterns.push({
          id: 'food-pattern',
          type: 'POOR_FOOD_PATTERN',
          icon: '🍽️',
          frequency: unhealthyDays,
          suggestion: `You chose unhealthy food ${unhealthyDays} out of 7 days. Try meal prepping on Sundays to eliminate daily "what to eat" decisions.`,
          decisionsEliminated: 21,
          color: '#ef4444'
        });
      }

      // PATTERN 3: Insufficient Sleep
      const avgSleep = recent7Days.reduce((sum, d) => 
        sum + d.sleep, 0) / 7;
      
      if (avgSleep < 7) {
        patterns.push({
          id: 'sleep-pattern',
          type: 'POOR_SLEEP_PATTERN',
          icon: '😴',
          avgSleep: avgSleep.toFixed(1),
          frequency: 7,
          suggestion: `Average sleep: ${avgSleep.toFixed(1)} hours. Set a fixed bedtime (e.g., 10:30 PM) to eliminate nightly "when to sleep" decisions and improve rest.`,
          decisionsEliminated: 7,
          color: '#8b5cf6'
        });
      }

      // PATTERN 4: Low Exercise Frequency
      const exerciseDays = recent7Days.filter(d => d.exercise).length;
      
      if (exerciseDays <= 2) {
        patterns.push({
          id: 'exercise-pattern',
          type: 'LOW_EXERCISE',
          icon: '💪',
          frequency: exerciseDays,
          suggestion: `Only ${exerciseDays} out of 7 days with exercise. Schedule fixed workout times (e.g., Monday/Wednesday/Friday at 6 PM) to build consistency.`,
          decisionsEliminated: 5,
          color: '#10b981'
        });
      }

      // PATTERN 5: Water Intake
      const lowWaterDays = recent7Days.filter(d => 
        d.water === '2L' || !d.water).length;
      
      if (lowWaterDays >= 5) {
        patterns.push({
          id: 'water-pattern',
          type: 'LOW_HYDRATION',
          icon: '💧',
          frequency: lowWaterDays,
          suggestion: `Low water intake on ${lowWaterDays}/7 days. Keep a water bottle at your desk and set hourly reminders to eliminate "should I drink water?" decisions.`,
          decisionsEliminated: 14,
          color: '#06b6d4'
        });
      }
    }

    // PATTERN 6: Evening Task Logging
    if (tasks.length >= 5) {
      const eveningTasks = tasks.filter(task => {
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
          suggestion: `You log ${eveningTasks.length} tasks in the evening when decision-making ability is lowest. Try planning your day in the morning (9-11 AM) when mental clarity is highest.`,
          decisionsEliminated: eveningTasks.length,
          color: '#6366f1'
        });
      }
    }

    // PATTERN 7: Task Overload
    const activeTasks = tasks.filter(t => !t.completed);
    if (activeTasks.length >= 15) {
      patterns.push({
        id: 'task-overload',
        type: 'TASK_OVERLOAD',
        icon: '🚨',
        frequency: activeTasks.length,
        suggestion: `You have ${activeTasks.length} active tasks! This causes decision paralysis. Focus on completing 3-5 tasks before adding more.`,
        decisionsEliminated: Math.floor(activeTasks.length / 2),
        color: '#dc2626'
      });
    }

    return patterns;
  }

  // Calculate priority for each task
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

  // Sort tasks by priority (use _id from MongoDB)
  const sortedTasks = tasks
    .filter(task => !task.completed)
    .map(task => ({ ...task, priority: calculatePriority(task) }))
    .sort((a, b) => b.priority - a.priority);

  // Get priority level and color
  const getPriorityInfo = (score) => {
    if (score >= 80) return { level: 'HIGH', color: '#ef4444', emoji: '🔴' };
    if (score >= 50) return { level: 'MEDIUM', color: '#f59e0b', emoji: '🟡' };
    return { level: 'LOW', color: '#10b981', emoji: '🟢' };
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = date - now;
    const hours = diff / (1000 * 60 * 60);

    if (hours < 0) return 'Overdue!';
    if (hours < 24) return `Today, ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    if (hours < 48) return `Tomorrow, ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  // ═══════════════════════════════════════════
  //          CALENDAR HELPER FUNCTIONS
  // ═══════════════════════════════════════════

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    // 0 = Sunday, adjust to Monday-start: (day + 6) % 7
    const day = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    return (day + 6) % 7; // Monday = 0, Sunday = 6
  };

  const isSameDay = (d1, d2) => {
    return d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();
  };

  const isToday = (date) => isSameDay(date, new Date());

  const getTasksForDate = (date) => {
    return sortedTasks.filter(task => {
      const taskDate = new Date(task.deadline);
      return isSameDay(taskDate, date);
    });
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    setSelectedDate(null);
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    setSelectedDate(null);
  };

  const goToToday = () => {
    setCurrentMonth(new Date());
    setSelectedDate(new Date());
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const monthName = currentMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' });
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    // Build calendar grid cells
    const cells = [];

    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
      cells.push(<div key={`empty-${i}`} className="calendar-cell empty"></div>);
    }

    // Day cells
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const dayTasks = getTasksForDate(date);
      const isSelected = selectedDate && isSameDay(date, selectedDate);
      const isTodayDate = isToday(date);

      // Get priority dots for this day
      const highCount = dayTasks.filter(t => t.priority >= 80).length;
      const medCount = dayTasks.filter(t => t.priority >= 50 && t.priority < 80).length;
      const lowCount = dayTasks.filter(t => t.priority < 50).length;

      cells.push(
        <div
          key={`day-${day}`}
          className={`calendar-cell ${dayTasks.length > 0 ? 'has-tasks' : ''} ${isSelected ? 'selected' : ''} ${isTodayDate ? 'today' : ''}`}
          onClick={() => setSelectedDate(date)}
        >
          <span className="day-number">{day}</span>
          {dayTasks.length > 0 && (
            <div className="task-dots">
              {highCount > 0 && <span className="dot dot-high" title={`${highCount} high priority`}>{highCount}</span>}
              {medCount > 0 && <span className="dot dot-medium" title={`${medCount} medium priority`}>{medCount}</span>}
              {lowCount > 0 && <span className="dot dot-low" title={`${lowCount} low priority`}>{lowCount}</span>}
            </div>
          )}
        </div>
      );
    }

    // Tasks for the selected date
    const selectedDayTasks = selectedDate ? getTasksForDate(selectedDate) : [];

    return (
      <div className="calendar-full">
        {/* Calendar Header */}
        <div className="calendar-nav">
          <button className="cal-nav-btn" onClick={prevMonth}>← Prev</button>
          <div className="cal-nav-center">
            <h3 className="cal-month-title">{monthName}</h3>
            <button className="cal-today-btn" onClick={goToToday}>Today</button>
          </div>
          <button className="cal-nav-btn" onClick={nextMonth}>Next →</button>
        </div>

        {/* Day Headers */}
        <div className="calendar-grid">
          {dayNames.map(name => (
            <div key={name} className="calendar-day-header">{name}</div>
          ))}
          {cells}
        </div>

        {/* Legend */}
        <div className="calendar-legend">
          <span className="legend-item"><span className="dot dot-high"></span> High Priority</span>
          <span className="legend-item"><span className="dot dot-medium"></span> Medium</span>
          <span className="legend-item"><span className="dot dot-low"></span> Low</span>
        </div>

        {/* Selected Day Detail Panel */}
        {selectedDate && (
          <div className="selected-day-panel">
            <h3 className="panel-title">
              📋 {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </h3>
            {selectedDayTasks.length === 0 ? (
              <p className="panel-empty">No tasks due on this day ✨</p>
            ) : (
              <div className="panel-tasks">
                {selectedDayTasks.map(task => {
                  const priorityInfo = getPriorityInfo(task.priority);
                  return (
                    <div key={task._id || task.id} className="panel-task-card" style={{ borderLeftColor: priorityInfo.color }}>
                      <div className="panel-task-header">
                        <span>{priorityInfo.emoji} {task.name}</span>
                        <span className="panel-task-score" style={{ color: priorityInfo.color }}>{task.priority}/100</span>
                      </div>
                      <div className="panel-task-meta">
                        <span>📁 {task.category}</span>
                        <span>⭐ {task.importance}/5</span>
                        <span>⏰ {new Date(task.deadline).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <button className="panel-complete-btn" onClick={() => onMarkComplete(task._id || task.id)}>
                        ✓ Done
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // Generate routine insights
  const getRoutineInsights = () => {
    if (routineData.length === 0) return null;

    const recentWeek = routineData.slice(-7);
    
    const healthyDays = recentWeek.filter(d => d.food === 'healthy').length;
    const foodInsight = healthyDays >= 5 
      ? `Amazing! You ate healthy ${healthyDays}/7 days! 🎉`
      : `You ate healthy ${healthyDays}/7 days. Try adding more veggies! 🥗`;

    const avgSleep = recentWeek.reduce((sum, d) => sum + d.sleep, 0) / recentWeek.length;
    const sleepInsight = avgSleep >= 7 
      ? `Great sleep! Average: ${avgSleep.toFixed(1)} hours 😴`
      : `Try sleeping more. Average: ${avgSleep.toFixed(1)} hours. Aim for 7-8h! 🌙`;

    const exerciseDays = recentWeek.filter(d => d.exercise).length;
    const exerciseInsight = exerciseDays >= 3
      ? `${exerciseDays}-day exercise streak! Keep it up! 💪`
      : `Only ${exerciseDays} days of exercise. Every bit counts! 🏃`;

    return { foodInsight, sleepInsight, exerciseInsight };
  };

  const insights = getRoutineInsights();

  // Empty state
  if (tasks.length === 0 && routineData.length === 0) {
    return (
      <div className={`insights ${darkMode ? 'dark' : 'light'}`}>
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h2>No Data Yet</h2>
          <p>Start logging tasks and routines to see your insights!</p>
        </div>
      </div>
    );
  }

  // Calculate total decisions that could be eliminated
  const totalDecisionsEliminated = detectedPatterns.reduce(
    (sum, pattern) => sum + pattern.decisionsEliminated, 0
  );

  return (
    <div className={`insights ${darkMode ? 'dark' : 'light'}`}>
      <div className="insights-header">
        <h1 className="page-title">📊 Your Insights</h1>
        <p className="page-subtitle">Smart prioritization based on deadlines and importance</p>
      </div>

      {/* PATTERN DETECTION SECTION */}
      {detectedPatterns.length > 0 && (
        <div className="patterns-section">
          <div className="patterns-header">
            <h2 className="section-title">
              <span className="title-icon">🔍</span>
              Patterns Detected
            </h2>
            <p className="patterns-subtitle">
              We found <strong>{detectedPatterns.length}</strong> decision patterns that could be automated
            </p>
            {totalDecisionsEliminated > 0 && (
              <div className="total-impact">
                <span className="impact-icon">⚡</span>
                <span>Potential to eliminate <strong>{totalDecisionsEliminated} decisions per month</strong></span>
              </div>
            )}
          </div>

          <div className="patterns-grid">
            {detectedPatterns.map((pattern) => (
              <div 
                key={pattern.id} 
                className="pattern-card"
                style={{ borderLeftColor: pattern.color }}
              >
                <div className="pattern-badge" style={{ color: pattern.color }}>
                  {pattern.icon}
                </div>
                
                <h3 className="pattern-title">
                  {pattern.category || pattern.type.replace(/_/g, ' ')}
                </h3>
                
                <div className="pattern-meta">
                  <span className="pattern-frequency">
                    📈 Frequency: <strong>{pattern.frequency}</strong> times
                  </span>
                  {pattern.avgImportance && (
                    <span className="pattern-importance">
                      ⭐ Avg Importance: <strong>{pattern.avgImportance}/5</strong>
                    </span>
                  )}
                </div>
                
                <div className="pattern-suggestion">
                  💡 {pattern.suggestion}
                </div>
                
                <div className="pattern-impact">
                  ⚡ Could eliminate <strong>{pattern.decisionsEliminated} decisions/month</strong>
                </div>
                
                <button className="create-routine-btn">
                  ✨ Create Routine for This
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* View Toggle */}
      {tasks.length > 0 && (
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            📋 List View
          </button>
          <button
            className={`toggle-btn ${viewMode === 'calendar' ? 'active' : ''}`}
            onClick={() => setViewMode('calendar')}
          >
            📅 Calendar View
          </button>
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && tasks.length > 0 && (
        <div className="list-view">
          <h2 className="section-title">🎯 Priority Ladder</h2>
          <div className="tasks-list">
            {sortedTasks.map(task => {
              const priorityInfo = getPriorityInfo(task.priority);
              return (
                <div
                  key={task._id || task.id}
                  className="task-card"
                  style={{ borderLeftColor: priorityInfo.color }}
                >
                  <div className="task-priority">
                    <span className="priority-emoji">{priorityInfo.emoji}</span>
                    <span className="priority-label" style={{ color: priorityInfo.color }}>
                      {priorityInfo.level} PRIORITY
                    </span>
                    <span className="priority-score">{task.priority}/100</span>
                  </div>

                  <h3 className="task-name">{task.name}</h3>
                  
                  <div className="task-meta">
                    <span className="task-category">📁 {task.category}</span>
                    <span className="task-deadline">⏰ {formatDate(task.deadline)}</span>
                    <span className="task-importance">⭐ {task.importance}/5</span>
                  </div>

                  <button
                    className="complete-btn"
                    onClick={() => onMarkComplete(task._id || task.id)}
                  >
                    ✓ Mark as Done
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Calendar View */}
      {viewMode === 'calendar' && tasks.length > 0 && (
        <div className="calendar-view">
          <h2 className="section-title">📅 Calendar Overview</h2>
          {renderCalendar()}
        </div>
      )}

      {/* Routine Insights */}
      {insights && (
        <div className="routine-insights">
          <h2 className="section-title">🔄 Routine Insights (Last 7 Days)</h2>
          <div className="insights-grid">
            <div className="insight-card food">
              <div className="insight-icon">🍽️</div>
              <h3>Food Habits</h3>
              <p>{insights.foodInsight}</p>
            </div>

            <div className="insight-card sleep">
              <div className="insight-icon">😴</div>
              <h3>Sleep Pattern</h3>
              <p>{insights.sleepInsight}</p>
            </div>

            <div className="insight-card exercise">
              <div className="insight-icon">💪</div>
              <h3>Exercise Streak</h3>
              <p>{insights.exerciseInsight}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Insights;
