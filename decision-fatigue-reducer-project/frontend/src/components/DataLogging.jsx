import { useState } from 'react';
import './DataLogging.css';

const DataLogging = ({ onAddTask, onAddRoutineEntry, darkMode }) => {
  const [activeSection, setActiveSection] = useState('deadline');
  const [submitting, setSubmitting] = useState(false);

  // Deadline Task Form State
  const [taskForm, setTaskForm] = useState({
    name: '',
    deadline: '',
    category: 'Work',
    importance: 3
  });

  // Routine Tracking State
  const [routineForm, setRoutineForm] = useState({
    food: null,
    sleep: 7,
    exercise: null,
    water: null
  });

  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const success = await onAddTask(taskForm);
    setSubmitting(false);
    if (success) {
      setTaskForm({
        name: '',
        deadline: '',
        category: 'Work',
        importance: 3
      });
      alert('✅ Task added successfully!');
    } else {
      alert('❌ Failed to add task. Please try again.');
    }
  };

  const handleRoutineSubmit = async () => {
    if (!routineForm.food || routineForm.exercise === null || !routineForm.water) {
      alert('Please fill all routine fields');
      return;
    }
    setSubmitting(true);
    const success = await onAddRoutineEntry(routineForm);
    setSubmitting(false);
    if (success) {
      setRoutineForm({
        food: null,
        sleep: 7,
        exercise: null,
        water: null
      });
      alert('✅ Routine logged successfully!');
    } else {
      alert('❌ Failed to log routine. Please try again.');
    }
  };

  return (
    <div className={`data-logging ${darkMode ? 'dark' : 'light'}`}>
      <div className="section-selector">
        <button
          className={`section-btn ${activeSection === 'deadline' ? 'active' : ''}`}
          onClick={() => setActiveSection('deadline')}
        >
          ⏰ Deadline Tasks
        </button>
        <button
          className={`section-btn ${activeSection === 'routine' ? 'active' : ''}`}
          onClick={() => setActiveSection('routine')}
        >
          🔄 Routine Tracking
        </button>
      </div>

      {activeSection === 'deadline' ? (
        <div className="deadline-section">
          <h2 className="section-title">📋 Log a Deadline Task</h2>
          <p className="section-subtitle">Add tasks with deadlines to prioritize your work</p>

          <form className="task-form" onSubmit={handleTaskSubmit}>
            <div className="form-group">
              <label>Task Name *</label>
              <input
                type="text"
                placeholder="e.g., Submit project report"
                value={taskForm.name}
                onChange={(e) => setTaskForm({ ...taskForm, name: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Deadline *</label>
                <input
                  type="datetime-local"
                  value={taskForm.deadline}
                  onChange={(e) => setTaskForm({ ...taskForm, deadline: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  value={taskForm.category}
                  onChange={(e) => setTaskForm({ ...taskForm, category: e.target.value })}
                >
                  <option value="Work">Work</option>
                  <option value="Study">Study</option>
                  <option value="Personal">Personal</option>
                  <option value="Health">Health</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>
                Importance Level: <span className="importance-value">{taskForm.importance}/5</span>
              </label>
              <input
                type="range"
                min="1"
                max="5"
                value={taskForm.importance}
                onChange={(e) => setTaskForm({ ...taskForm, importance: parseInt(e.target.value) })}
                className="range-slider"
              />
              <div className="range-labels">
                <span>Low</span>
                <span>High</span>
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? '⏳ Adding...' : '➕ Add Task'}
            </button>
          </form>
        </div>
      ) : (
        <div className="routine-section">
          <h2 className="section-title">🎯 Track Your Daily Routine</h2>
          <p className="section-subtitle">Quick daily check-in (takes 30 seconds)</p>

          <div className="routine-cards">
            {/* Food */}
            <div className="routine-card">
              <div className="card-icon">🍽️</div>
              <h3>What did you eat today?</h3>
              <div className="emoji-options">
                <button
                  className={`emoji-btn ${routineForm.food === 'healthy' ? 'selected' : ''}`}
                  onClick={() => setRoutineForm({ ...routineForm, food: 'healthy' })}
                >
                  😊 Healthy
                </button>
                <button
                  className={`emoji-btn ${routineForm.food === 'okay' ? 'selected' : ''}`}
                  onClick={() => setRoutineForm({ ...routineForm, food: 'okay' })}
                >
                  😐 Okay
                </button>
                <button
                  className={`emoji-btn ${routineForm.food === 'unhealthy' ? 'selected' : ''}`}
                  onClick={() => setRoutineForm({ ...routineForm, food: 'unhealthy' })}
                >
                  😅 Could be better
                </button>
              </div>
            </div>

            {/* Sleep */}
            <div className="routine-card">
              <div className="card-icon">😴</div>
              <h3>How much did you sleep?</h3>
              <div className="sleep-slider">
                <span className="sleep-value">{routineForm.sleep} hours</span>
                <input
                  type="range"
                  min="4"
                  max="12"
                  value={routineForm.sleep}
                  onChange={(e) => setRoutineForm({ ...routineForm, sleep: parseInt(e.target.value) })}
                  className="range-slider"
                />
                <div className="range-labels">
                  <span>4h</span>
                  <span>12h</span>
                </div>
              </div>
            </div>

            {/* Exercise */}
            <div className="routine-card">
              <div className="card-icon">💪</div>
              <h3>Did you exercise?</h3>
              <div className="emoji-options">
                <button
                  className={`emoji-btn ${routineForm.exercise === true ? 'selected' : ''}`}
                  onClick={() => setRoutineForm({ ...routineForm, exercise: true })}
                >
                  ✅ Yes
                </button>
                <button
                  className={`emoji-btn ${routineForm.exercise === false ? 'selected' : ''}`}
                  onClick={() => setRoutineForm({ ...routineForm, exercise: false })}
                >
                  ❌ No
                </button>
              </div>
            </div>

            {/* Water */}
            <div className="routine-card">
              <div className="card-icon">💧</div>
              <h3>Water intake?</h3>
              <div className="emoji-options">
                <button
                  className={`emoji-btn ${routineForm.water === '2L' ? 'selected' : ''}`}
                  onClick={() => setRoutineForm({ ...routineForm, water: '2L' })}
                >
                  2L
                </button>
                <button
                  className={`emoji-btn ${routineForm.water === '3L' ? 'selected' : ''}`}
                  onClick={() => setRoutineForm({ ...routineForm, water: '3L' })}
                >
                  3L
                </button>
                <button
                  className={`emoji-btn ${routineForm.water === '4L+' ? 'selected' : ''}`}
                  onClick={() => setRoutineForm({ ...routineForm, water: '4L+' })}
                >
                  4L+
                </button>
              </div>
            </div>
          </div>

          <button className="submit-btn" onClick={handleRoutineSubmit} disabled={submitting}>
            {submitting ? '⏳ Saving...' : '💾 Log Today\'s Routine'}
          </button>
        </div>
      )}
    </div>
  );
};

export default DataLogging;
