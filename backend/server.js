const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage
let tasks = [];
let nextId = 1;

// Helper function to find task by id
const findTaskById = (id) => {
  return tasks.find(task => task.id === parseInt(id));
};

// Helper function to validate task data
const validateTask = (title) => {
  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return 'Title is required and must be a non-empty string';
  }
  if (title.length > 200) {
    return 'Title must be less than 200 characters';
  }
  return null;
};

// GET /tasks - Return all tasks
app.get('/tasks', (req, res) => {
  try {
    res.json({
      success: true,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve tasks'
    });
  }
});

// POST /tasks - Create a new task
app.post('/tasks', (req, res) => {
  try {
    const { title } = req.body;
    
    // Validate input
    const validationError = validateTask(title);
    if (validationError) {
      return res.status(400).json({
        success: false,
        error: validationError
      });
    }

    // Create new task
    const newTask = {
      id: nextId++,
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    res.status(201).json({
      success: true,
      data: newTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create task'
    });
  }
});

// PATCH /tasks/:id - Update a task status
app.patch('/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;

    // Find task
    const task = findTaskById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    // Validate completed status
    if (typeof completed !== 'boolean') {
      return res.status(400).json({
        success: false,
        error: 'Completed must be a boolean value'
      });
    }

    // Update task
    task.completed = completed;

    res.json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update task'
    });
  }
});

// DELETE /tasks/:id - Delete a task
app.delete('/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;

    // Find task index
    const taskIndex = tasks.findIndex(task => task.id === parseInt(id));
    if (taskIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    // Remove task
    const deletedTask = tasks.splice(taskIndex, 1)[0];

    res.json({
      success: true,
      data: deletedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete task'
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Task Manager API running on http://localhost:${PORT}`);
});
