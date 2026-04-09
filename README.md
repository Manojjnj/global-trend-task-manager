# Task Manager Application

A simple full-stack task manager application built with React and Node.js/Express.

## Features

- ✅ Create new tasks
- ✅ View all tasks
- ✅ Mark tasks as completed
- ✅ Delete tasks
- ✅ Loading and error states
- ✅ Task count statistics
- ✅ Clean and responsive UI
- RESTful API integration between frontend and backend

## Tech Stack

**Frontend:**
- React 18
- Vite (build tool)
- CSS3

**Backend:**
- Node.js
- Express.js
- In-memory storage

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Setup and Installation

### 1. Clone or extract the project

```bash
cd global-trend-task-manager
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## Running the Application

You'll need to run both the backend and frontend servers.

### Terminal 1: Start the Backend Server

```bash
cd backend
npm start
```

The backend API will start on `http://localhost:3001`

### Terminal 2: Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:3000`

### Access the Application

Open your browser and navigate to: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create a new task |
| PATCH | `/tasks/:id` | Update task completion status |
| DELETE | `/tasks/:id` | Delete a task |

### Example API Requests

**Create a task:**
```bash
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "My new task"}'
```

**Get all tasks:**
```bash
curl http://localhost:3001/tasks
```

**Toggle task completion:**
```bash
curl -X PATCH http://localhost:3001/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a task:**
```bash
curl -X DELETE http://localhost:3001/tasks/1
```

## Project Structure

```
global-trend-task-manager
├── backend/
│   ├── package.json
│   └── server.js          # Express API server
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx       # React entry point
│       ├── App.jsx        # Main application component
│       └── index.css      # Styling
└── README.md
```

## Design Decisions and Trade-offs

### Backend
- **In-memory storage**: Used for simplicity as per assignment requirements. Data is lost on server restart. For production, would use a database (PostgreSQL, MongoDB, etc.).
- **Simple validation**: Basic input validation on title and completed status. Could be enhanced with a validation library like Joi or Zod.
- **Error handling**: Consistent JSON response structure with success/error fields for easy frontend handling.

### Frontend
- **Vite**: Chosen for fast development and modern build tooling over Create React App.
- **Single component**: All logic in App.jsx for simplicity. In a larger app, would split into separate components (TaskList, TaskItem, TaskForm, etc.).
- **State management**: Used React's built-in useState/useEffect. For larger apps, might use Context API or Redux.
- **No persistence**: Tasks are lost on page refresh since backend uses in-memory storage.

### Scope Control
- Kept styling minimal but functional
- Focused on core CRUD operations
- Clear separation between frontend and backend
- Prioritized working functionality over advanced features

## Potential Enhancements (Out of Scope)

- [ ] Task filtering by status
- [ ] Edit task title
- [ ] Persistent storage (database)
- [ ] Unit and integration tests
- [ ] Docker setup
- [ ] Task priority levels
- [ ] Due dates
- [ ] Search functionality

## Time Estimate

This solution was designed to be completed in approximately 1-2 hours, focusing on:
- Clean, readable code structure
- Working API integration
- Basic error handling and validation
- User feedback (loading states, error messages)

---

Author: Manoj J
Assignment: Global Trend Full Stack Technical Assessment