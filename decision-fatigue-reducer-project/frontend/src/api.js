const API_BASE = '/api';

/**
 * Central API helper that auto-attaches JWT token
 */
const apiRequest = async (endpoint, method = 'GET', body = null) => {
  const token = localStorage.getItem('token');

  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

// Auth API
export const registerUser = (name, email, password) =>
  apiRequest('/auth/register', 'POST', { name, email, password });

export const loginUser = (email, password) =>
  apiRequest('/auth/login', 'POST', { email, password });

export const getProfile = () =>
  apiRequest('/auth/profile');

// Tasks API
export const getTasks = () =>
  apiRequest('/tasks');

export const createTask = (taskData) =>
  apiRequest('/tasks', 'POST', taskData);

export const updateTask = (id, taskData) =>
  apiRequest(`/tasks/${id}`, 'PUT', taskData);

export const deleteTask = (id) =>
  apiRequest(`/tasks/${id}`, 'DELETE');

// Routine API
export const getRoutineEntries = () =>
  apiRequest('/routine');

export const createRoutineEntry = (routineData) =>
  apiRequest('/routine', 'POST', routineData);

// Insights API
export const getInsights = () =>
  apiRequest('/insights');

export default apiRequest;
