import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import DataLogging from '../components/DataLogging';
import Insights from '../components/Insights';
import { getTasks, createTask, deleteTask, getRoutineEntries, createRoutineEntry } from '../api';
import './Dashboard.css';

const Dashboard = ({ onLogout, token }) => {
  const [activeTab, setActiveTab] = useState('logging');
  const [darkMode, setDarkMode] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [routineData, setRoutineData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from backend on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasksData, routineDataRes] = await Promise.all([
          getTasks(),
          getRoutineEntries(),
        ]);
        setTasks(tasksData);
        setRoutineData(routineDataRes);
      } catch (error) {
        console.error('Failed to fetch data:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Load dark mode preference from localStorage (UI-only pref)
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode) setDarkMode(savedDarkMode === 'true');
  }, []);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const addTask = async (task) => {
    try {
      const newTask = await createTask(task);
      setTasks([newTask, ...tasks]);
      return true;
    } catch (error) {
      console.error('Failed to add task:', error.message);
      return false;
    }
  };

  const markTaskComplete = async (taskId) => {
    try {
      await deleteTask(taskId);
      setTasks(tasks.filter(task => task._id !== taskId));
    } catch (error) {
      console.error('Failed to delete task:', error.message);
    }
  };

  const addRoutineEntry = async (entry) => {
    try {
      const newEntry = await createRoutineEntry(entry);
      setRoutineData([newEntry, ...routineData]);
      return true;
    } catch (error) {
      console.error('Failed to add routine:', error.message);
      return false;
    }
  };

  if (loading) {
    return (
      <div className={`dashboard ${darkMode ? 'dark' : 'light'}`}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '1.5em', opacity: 0.7 }}>
          ⏳ Loading your data...
        </div>
      </div>
    );
  }

  return (
    <div className={`dashboard ${darkMode ? 'dark' : 'light'}`}>
      <Navbar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onLogout={onLogout}
      />

      <div className="dashboard-content">
        {activeTab === 'logging' ? (
          <DataLogging 
            onAddTask={addTask}
            onAddRoutineEntry={addRoutineEntry}
            darkMode={darkMode}
          />
        ) : (
          <Insights 
            tasks={tasks}
            routineData={routineData}
            onMarkComplete={markTaskComplete}
            darkMode={darkMode}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
