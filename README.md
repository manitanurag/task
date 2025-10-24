# Task Management System - MERN Stack

A complete Task Management System built with MERN stack (MongoDB, Express, React, Node.js) using MVC architecture.

## Features

- ✅ User Authentication (Register/Login)
- ✅ **Admin Registration with Secret Code**
- ✅ Create, Read, Update, Delete Tasks
- ✅ Task Priority Management (High=Red, Medium=Yellow, Low=Green)
- ✅ Task Status Update (Pending, Completed)
- ✅ Color-coded Priority Boards (3 columns)
- ✅ Pagination with AJAX
- ✅ User Management (Admin only)
- ✅ Task Assignment to Users
- ✅ Confirmation Dialog for Deletion
- ✅ Role-based Access Control (Admin/User)
- ✅ Clean MVC Architecture

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router v6
- Axios for API calls
- CSS3 for styling

## Project Structure

```
task-management-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── taskController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── userRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Navbar.css
    │   │   └── PrivateRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Login.css
    │   │   ├── Register.jsx
    │   │   ├── TaskList.jsx
    │   │   ├── TaskList.css
    │   │   ├── TaskDetail.jsx
    │   │   ├── TaskDetail.css
    │   │   ├── TaskCreate.jsx
    │   │   ├── TaskEdit.jsx
    │   │   ├── TaskForm.css
    │   │   ├── UserList.jsx
    │   │   └── UserList.css
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.jsx
    │   └── index.css
    └── package.json
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to backend directory:
```powershell
cd task-management-system/backend
```

2. Install dependencies:
```powershell
npm install
```

3. Create .env file:
```powershell
copy .env.example .env
```

4. Update .env with your MongoDB URI and JWT secret:
```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanagement
JWT_SECRET=your_jwt_secret_key_change_this
```

5. Start the server:
```powershell
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```powershell
cd task-management-system/frontend
```

2. Install dependencies:
```powershell
npm install
```

3. Start React app:
```powershell
npm start
```

Frontend will run on http://localhost:3000

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user

### Tasks
- GET `/api/tasks` - Get all tasks (with pagination & filters)
- GET `/api/tasks/:id` - Get single task
- POST `/api/tasks` - Create task
- PUT `/api/tasks/:id` - Update task
- DELETE `/api/tasks/:id` - Delete task
- PATCH `/api/tasks/:id/status` - Update task status
- PATCH `/api/tasks/:id/priority` - Update task priority

### Users (Admin only)
- GET `/api/users` - Get all users
- GET `/api/users/:id` - Get single user
- POST `/api/users` - Create user
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user

## Default Credentials

### Creating Admin User:

**Method 1: Registration Page (Recommended)**
1. Go to `http://localhost:3000/register`
2. Fill the form:
   - Username: `admin`
   - Email: `admin@example.com`
   - Password: `admin123`
   - Account Type: Select **"Admin"**
   - Admin Code: `ADMIN2025`
3. Click Register

**Method 2: MongoDB Direct Update**
```javascript
// Update existing user to admin in MongoDB
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)
```

📖 **For detailed admin setup, see [ADMIN_SETUP.md](./ADMIN_SETUP.md)**

## Features Breakdown

### 1. Task Creation
- Form with title, description, due date
- Priority selection (High, Medium, Low)
- User assignment dropdown (shows all users)

### 2. Task List
- **3 color-coded priority boards:**
  - 🔴 High Priority (Red)
  - 🟡 Medium Priority (Yellow)
  - 🟢 Low Priority (Green)
- Pagination support
- Filter by status and priority
- AJAX-based updates (no page refresh)

### 3. Task Details
- View full task information
- Quick status updates
- Priority management
- See task creator and assignee

### 4. Task Editing
- Update all task fields
- Reassign tasks
- Change priority and status

### 5. Task Deletion
- Confirmation dialog
- Authorization check

### 6. User Authentication
- JWT-based authentication
- Protected routes
- Role-based access

### 7. User Management
- Admin can add/remove users
- Assign tasks to users
- Role management

### 8. Priority Management
- Visual color-coding:
  - 🔴 Urgent (Red)
  - 🟠 High (Orange)
  - 🟡 Medium (Yellow)
  - 🔵 Low (Blue)
- Drag-and-drop style boards
- Easy priority updates

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Role-based authorization
- Input validation

## License

MIT

## Author

Built with ❤️ using MERN Stack
