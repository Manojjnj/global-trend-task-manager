import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:3001';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  // Fetch all tasks
  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/tasks`);
      const data = await response.json();
      
      if (data.success) {
        setTasks(data.data);
      } else {
        setError('Failed to load tasks');
      }
    } catch (err) {
      setError('Failed to connect to the server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  // Load tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Add a new task
  const handleAddTask = async (e) => {
    e.preventDefault();
    
    if (!newTaskTitle.trim()) {
      return;
    }

    setSubmitLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: newTaskTitle }),
      });

      const data = await response.json();

      if (data.success) {
        setTasks([...tasks, data.data]);
        setNewTaskTitle('');
      } else {
        setError(data.error || 'Failed to create task');
      }
    } catch (err) {
      setError('Failed to create task. Please try again.');
    } finally {
      setSubmitLoading(false);
    }
  };

  // Toggle task completion
  const handleToggleComplete = async (taskId, currentStatus) => {
    setError(null);
    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed: !currentStatus }),
      });

      const data = await response.json();

      if (data.success) {
        setTasks(tasks.map(task => 
          task.id === taskId ? data.data : task
        ));
      } else {
        setError(data.error || 'Failed to update task');
      }
    } catch (err) {
      setError('Failed to update task. Please try again.');
    }
  };

  // Delete a task
  const handleDeleteTask = async (taskId) => {
    setError(null);
    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        setTasks(tasks.filter(task => task.id !== taskId));
      } else {
        setError(data.error || 'Failed to delete task');
      }
    } catch (err) {
      setError('Failed to delete task. Please try again.');
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Task Manager</h1>

        {/* Error message */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Add task form */}
        <form onSubmit={handleAddTask} className="task-form">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Enter a new task..."
            className="task-input"
            disabled={submitLoading}
          />
          <button 
            type="submit" 
            className="add-button"
            disabled={submitLoading || !newTaskTitle.trim()}
          >
            {submitLoading ? 'Adding...' : 'Add Task'}
          </button>
        </form>

        {/* Loading state */}
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <>
            {/* Task list */}
            {tasks.length === 0 ? (
              <div className="empty-state">
                No tasks yet. Add one above to get started!
              </div>
            ) : (
              <ul className="task-list">
                {tasks.map((task) => (
                  <li key={task.id} className="task-item">
                    <div className="task-content">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleToggleComplete(task.id, task.completed)}
                        className="task-checkbox"
                      />
                      <span className={task.completed ? 'task-title completed' : 'task-title'}>
                        {task.title}
                      </span>
                      <span className="task-date">
                        {new Date(task.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {/* Task count */}
        {tasks.length > 0 && (
          <div className="task-count">
            Total: {tasks.length} | Completed: {tasks.filter(t => t.completed).length}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
