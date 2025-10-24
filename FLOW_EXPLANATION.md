# Complete Application Flow Explanation

## 🏗️ System Architecture Overview

```
Frontend (React)  ←→  Backend (Express/Node)  ←→  Database (MongoDB)
     Port 3000            Port 5000                 Port 27017
```

---

## 📋 Table of Contents
1. [Authentication Flow](#authentication-flow)
2. [Task Management Flow](#task-management-flow)
3. [User Management Flow](#user-management-flow)
4. [Data Models](#data-models)
5. [API Routes](#api-routes)
6. [Security & Authorization](#security--authorization)

---

## 🔐 Authentication Flow

### 1. User Registration

**Step-by-Step Process:**

```
User fills form → Frontend validation → API call → Backend validation → Create user → Hash password → Generate JWT → Return token
```

**Detailed Flow:**

1. **Frontend (`Register.jsx`)**:
   - User fills: username, email, password, confirmPassword, role, adminCode
   - Frontend validates:
     - Passwords match?
     - Password length >= 6?
     - If role='admin', check adminCode === 'ADMIN2025'
   - Calls `authAPI.register(data)`

2. **API Call (`api.js`)**:
   ```javascript
   axios.post('http://localhost:5000/api/auth/register', {
     username, email, password, role
   })
   ```

3. **Backend (`authController.js` → `register`)**:
   - Receives: `{ username, email, password, role }`
   - Check if user already exists: 
     ```javascript
     User.findOne({ $or: [{ email }, { username }] })
     ```
   - If exists → return error 400
   - If not exists → Create user:
     ```javascript
     User.create({ username, email, password, role: role || 'user' })
     ```

4. **User Model (`User.js`)**:
   - Before saving, hash password:
     ```javascript
     userSchema.pre('save', async function(next) {
       if (!this.isModified('password')) return next();
       const salt = await bcrypt.genSalt(10);
       this.password = await bcrypt.hash(this.password, salt);
     })
     ```

5. **Generate JWT Token**:
   ```javascript
   const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '30d' })
   ```

6. **Response to Frontend**:
   ```javascript
   {
     success: true,
     data: {
       _id, username, email, role, token
     }
   }
   ```

7. **Frontend (`AuthContext.jsx`)**:
   - Store token in localStorage:
     ```javascript
     localStorage.setItem('token', data.token)
     ```
   - Store user in state
   - Redirect to `/tasks`

---

### 2. User Login

**Step-by-Step Process:**

```
User enters credentials → API call → Find user → Compare password → Generate JWT → Return token
```

**Detailed Flow:**

1. **Frontend (`Login.jsx`)**:
   - User enters email & password
   - Calls `authAPI.login({ email, password })`

2. **Backend (`authController.js` → `login`)**:
   - Find user by email:
     ```javascript
     const user = await User.findOne({ email })
     ```
   - If not found → return error 401 "Invalid credentials"
   - Compare password:
     ```javascript
     const isMatch = await user.comparePassword(password)
     ```
   - `comparePassword` method (in User model):
     ```javascript
     userSchema.methods.comparePassword = async function(password) {
       return await bcrypt.compare(password, this.password)
     }
     ```
   - If match → Generate JWT token
   - Return: `{ success: true, data: { _id, username, email, role, token } }`

3. **Frontend**:
   - Store token in localStorage
   - Store user in AuthContext state
   - Redirect to `/tasks`

---

### 3. Protected Routes

**How Authentication Works on Every Request:**

1. **Frontend API Setup (`api.js`)**:
   ```javascript
   api.interceptors.request.use((config) => {
     const token = localStorage.getItem('token');
     if (token) {
       config.headers.Authorization = `Bearer ${token}`;
     }
     return config;
   })
   ```

2. **Backend Middleware (`authMiddleware.js` → `protect`)**:
   ```javascript
   // Extract token from header
   if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
     token = req.headers.authorization.split(' ')[1];
   }
   
   // Verify token
   const decoded = jwt.verify(token, JWT_SECRET);
   
   // Find user and attach to request
   req.user = await User.findById(decoded.id).select('-password');
   
   // Continue to next middleware/controller
   next();
   ```

3. **Now `req.user` is available in all protected routes**:
   - `req.user.id` → User's MongoDB _id
   - `req.user.role` → 'admin' or 'user'
   - `req.user.username`, `req.user.email`

---

## 📝 Task Management Flow

### 1. Create Task

**Flow:**

```
User fills form → Select assignee → API call → Validate → Create task → Populate user data → Return task
```

**Detailed:**

1. **Frontend (`TaskCreate.jsx`)**:
   - Component mounts → Fetch users:
     ```javascript
     useEffect(() => {
       fetchUsers(); // Calls userAPI.getUsers()
     }, [])
     ```
   - User fills: title, description, dueDate, priority, assignedTo
   - Submit → Call `taskAPI.createTask(formData)`

2. **Backend (`taskController.js` → `createTask`)**:
   ```javascript
   const task = await Task.create({
     title,
     description,
     dueDate,
     priority: priority || 'medium',
     createdBy: req.user.id,        // From JWT token
     assignedTo: assignedTo || req.user.id
   });
   ```

3. **Populate User Data**:
   ```javascript
   const populatedTask = await Task.findById(task._id)
     .populate('createdBy', 'username email')
     .populate('assignedTo', 'username email');
   ```
   - `.populate()` replaces user IDs with actual user objects
   - Only includes 'username' and 'email' fields

4. **Return to Frontend**:
   ```javascript
   {
     success: true,
     data: {
       _id: "abc123",
       title: "Task title",
       description: "...",
       dueDate: "2025-10-30",
       priority: "high",
       status: "pending",
       createdBy: { _id: "...", username: "admin", email: "..." },
       assignedTo: { _id: "...", username: "user1", email: "..." }
     }
   }
   ```

5. **Frontend**:
   - Navigate to `/tasks` list page
   - Tasks automatically refresh

---

### 2. View Tasks (List)

**Flow:**

```
User opens /tasks → Fetch tasks with filters → Group by priority → Display in columns
```

**Detailed:**

1. **Frontend (`TaskList.jsx`)**:
   ```javascript
   useEffect(() => {
     fetchTasks();
   }, [filters]); // Re-fetch when filters change
   ```

2. **API Call with Query Params**:
   ```javascript
   taskAPI.getTasks({ 
     status: 'pending', 
     priority: 'high', 
     page: 1, 
     limit: 10 
   })
   // Converts to: /api/tasks?status=pending&priority=high&page=1&limit=10
   ```

3. **Backend (`taskController.js` → `getTasks`)**:
   ```javascript
   const page = parseInt(req.query.page) || 1;
   const limit = parseInt(req.query.limit) || 10;
   const skip = (page - 1) * limit;
   
   const { status, priority, assignedTo } = req.query;
   
   let filter = {};
   
   // AUTHORIZATION: Admin sees all, User sees only their tasks
   if (req.user.role !== 'admin') {
     filter.$or = [
       { createdBy: req.user.id },
       { assignedTo: req.user.id }
     ];
   }
   
   // Apply filters
   if (status) filter.status = status;
   if (priority) filter.priority = priority;
   if (assignedTo) filter.assignedTo = assignedTo;
   
   // Fetch tasks
   const tasks = await Task.find(filter)
     .populate('createdBy', 'username email')
     .populate('assignedTo', 'username email')
     .sort({ createdAt: -1 })  // Newest first
     .skip(skip)
     .limit(limit);
   
   const total = await Task.countDocuments(filter);
   ```

4. **Return with Pagination**:
   ```javascript
   {
     success: true,
     data: [...tasks],
     pagination: {
       page: 1,
       limit: 10,
       total: 25,
       pages: 3  // Math.ceil(25/10)
     }
   }
   ```

5. **Frontend Group by Priority**:
   ```javascript
   const groupTasksByPriority = () => {
     return {
       high: tasks.filter(t => t.priority === 'high'),
       medium: tasks.filter(t => t.priority === 'medium'),
       low: tasks.filter(t => t.priority === 'low')
     };
   };
   ```

6. **Display in 3 Columns**:
   ```jsx
   <div className="priority-boards">
     {Object.entries(priorityGroups).map(([priority, priorityTasks]) => (
       <div className={`priority-board priority-${priority}`}>
         <h3>{priority.toUpperCase()} ({priorityTasks.length})</h3>
         {priorityTasks.map(task => (
           <TaskCard task={task} />
         ))}
       </div>
     ))}
   </div>
   ```

---

### 3. Update Task Status (AJAX)

**Flow:**

```
User clicks status dropdown → onChange event → API call → Update in DB → Re-fetch tasks → UI updates (no page reload)
```

**Detailed:**

1. **Frontend (`TaskList.jsx`)**:
   ```javascript
   const handleStatusChange = async (taskId, newStatus) => {
     try {
       await taskAPI.updateStatus(taskId, newStatus);
       fetchTasks();  // Re-fetch to update UI
     } catch (err) {
       alert('Failed to update status');
     }
   };
   ```

2. **API Call**:
   ```javascript
   // api.js
   updateStatus: (id, status) => 
     api.patch(`/tasks/${id}/status`, { status })
   ```

3. **Backend (`taskController.js` → `updateTaskStatus`)**:
   ```javascript
   const task = await Task.findById(req.params.id);
   
   // AUTHORIZATION: Can update if admin OR assigned user OR creator
   if (req.user.role !== 'admin' && 
       task.assignedTo?.toString() !== req.user.id && 
       task.createdBy.toString() !== req.user.id) {
     return res.status(403).json({ message: 'Not authorized' });
   }
   
   task.status = status;
   await task.save();  // Triggers updateAt timestamp update
   ```

4. **Frontend**:
   - `fetchTasks()` runs again
   - Tasks re-group by priority
   - UI updates without page reload (AJAX)

---

### 4. Update Task Priority (AJAX)

**Same flow as status update, but:**

```javascript
// Backend authorization stricter
if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user.id) {
  return res.status(403); // Only admin or creator can change priority
}
```

---

### 5. Delete Task

**Flow:**

```
User clicks delete → Confirmation dialog → API call → Check authorization → Delete from DB → Re-fetch tasks
```

**Detailed:**

1. **Frontend (`TaskList.jsx`)**:
   ```javascript
   const handleDelete = async (taskId) => {
     if (window.confirm('Are you sure you want to delete this task?')) {
       try {
         await taskAPI.deleteTask(taskId);
         fetchTasks();
       } catch (err) {
         alert('Failed to delete task');
       }
     }
   };
   ```

2. **Backend (`taskController.js` → `deleteTask`)**:
   ```javascript
   const task = await Task.findById(req.params.id);
   
   // Only admin or task creator can delete
   if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user.id) {
     return res.status(403).json({ message: 'Not authorized' });
   }
   
   await task.deleteOne();
   ```

3. **Button Visibility** (Frontend):
   ```jsx
   {(user.role === 'admin' || task.createdBy._id === user._id) && (
     <button onClick={() => handleDelete(task._id)}>Delete</button>
   )}
   ```

---

## 👥 User Management Flow (Admin Only)

### 1. Get Users (For Assignment)

**Special Feature: Excludes logged-in user**

**Flow:**

```
Component mounts → Fetch users → Exclude self → Display in dropdown
```

**Backend (`userController.js` → `getUsers`)**:
```javascript
const users = await User.find({ 
  _id: { $ne: req.user.id }  // $ne = "not equal"
}).select('-password');

// Result: All users EXCEPT currently logged-in user
```

**Why?** Admin shouldn't assign tasks to themselves.

---

### 2. Create User (Admin Panel)

**Flow:**

```
Admin clicks "Add User" → Fill form → API call → Check if exists → Create → Return user
```

**Backend (`userController.js` → `createUser`)**:
```javascript
// Check duplicate
const userExists = await User.findOne({ 
  $or: [{ email }, { username }] 
});

if (userExists) {
  return res.status(400).json({ message: 'User already exists' });
}

// Create
const user = await User.create({
  username, email, password, role: role || 'user'
});
```

**Route Protection**:
```javascript
// In userRoutes.js
router.route('/').post(protect, admin, createUser);
```
- `protect` → Must be logged in
- `admin` → Must have role='admin'

---

### 3. Update User

**Backend (`userController.js` → `updateUser`)**:
```javascript
const user = await User.findById(req.params.id);

if (username) user.username = username;
if (email) user.email = email;
if (role) user.role = role;  // Can promote user to admin

await user.save();
```

**Note:** Password not updated here (requires separate endpoint for security)

---

### 4. Delete User

**Backend (`userController.js` → `deleteUser`)**:
```javascript
const user = await User.findById(req.params.id);
await user.deleteOne();
```

**Important:** When user deleted, their tasks remain (with orphaned createdBy/assignedTo)

---

## 🗄️ Data Models

### User Model (`User.js`)

```javascript
{
  username: String (unique, required, min 3 chars),
  email: String (unique, required, lowercase),
  password: String (required, min 6 chars, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  createdAt: Date (auto)
}

// Methods:
comparePassword(password) → Boolean  // bcrypt.compare()

// Hooks:
pre('save') → Hash password if modified
```

---

### Task Model (`Task.js`)

```javascript
{
  title: String (required, max 200 chars),
  description: String (required),
  dueDate: Date (required),
  status: String (enum: ['pending', 'completed'], default: 'pending'),
  priority: String (enum: ['low', 'medium', 'high'], default: 'medium'),
  createdBy: ObjectId (ref: 'User', required),
  assignedTo: ObjectId (ref: 'User'),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}

// Hooks:
pre('save') → Update updatedAt timestamp
```

---

## 🛣️ API Routes

### Authentication Routes (`/api/auth`)

```
POST   /register    → Register new user (Public)
POST   /login       → Login user (Public)
GET    /me          → Get current user (Private)
```

### Task Routes (`/api/tasks`)

```
GET    /                  → Get all tasks (Private)
GET    /:id               → Get single task (Private)
POST   /                  → Create task (Private)
PUT    /:id               → Update task (Private)
DELETE /:id               → Delete task (Private)
PATCH  /:id/status        → Update status (Private)
PATCH  /:id/priority      → Update priority (Private)
```

### User Routes (`/api/users`)

```
GET    /           → Get all users (Private) - Excludes self
GET    /:id        → Get single user (Private + Admin)
POST   /           → Create user (Private + Admin)
PUT    /:id        → Update user (Private + Admin)
DELETE /:id        → Delete user (Private + Admin)
```

---

## 🔒 Security & Authorization

### Middleware Chain

**Example: Delete Task**

```javascript
router.route('/:id').delete(protect, deleteTask);
```

**Flow:**
1. Request hits route
2. `protect` middleware runs:
   - Extracts JWT token from header
   - Verifies token
   - Finds user
   - Attaches `req.user`
3. `deleteTask` controller runs:
   - Checks if user is admin OR task creator
   - If yes → Delete
   - If no → 403 error

---

### Authorization Levels

**Three levels of access:**

1. **Public** (No middleware):
   - Register
   - Login

2. **Private** (`protect` middleware):
   - All task operations
   - View users (for assignment)

3. **Private + Admin** (`protect + admin` middleware):
   - User CRUD operations
   - Full task access

---

### Authorization Logic Examples

**Task Viewing:**
```javascript
// Admin: See all tasks
if (req.user.role === 'admin') {
  filter = {};  // No filter
}

// User: See only their tasks
else {
  filter.$or = [
    { createdBy: req.user.id },
    { assignedTo: req.user.id }
  ];
}
```

**Task Deletion:**
```javascript
// Can delete if:
if (req.user.role === 'admin' || task.createdBy === req.user.id) {
  // Allow
} else {
  // 403 Forbidden
}
```

**Status Update:**
```javascript
// Can update if:
if (req.user.role === 'admin' || 
    task.assignedTo === req.user.id || 
    task.createdBy === req.user.id) {
  // Allow
} else {
  // 403 Forbidden
}
```

---

## 🎨 Frontend Flow

### Component Hierarchy

```
App
├── AuthContext (Global state)
├── Navbar
├── Routes
    ├── Public
    │   ├── /login → Login
    │   └── /register → Register
    └── Private (PrivateRoute wrapper)
        ├── /tasks → TaskList
        ├── /tasks/create → TaskCreate
        ├── /tasks/:id → TaskDetail
        ├── /tasks/edit/:id → TaskEdit
        └── /users → UserList (Admin only)
```

### State Management

**Global State (`AuthContext`)**:
```javascript
{
  user: { _id, username, email, role },
  token: "jwt...",
  login: (credentials) => Promise,
  register: (data) => Promise,
  logout: () => void
}
```

**Component Local State** (Example: TaskList):
```javascript
{
  tasks: [],
  loading: true,
  error: '',
  filters: { status: '', priority: '', page: 1, limit: 10 },
  pagination: { page, limit, total, pages }
}
```

---

## 🔄 Complete User Journey Examples

### Journey 1: Admin Creates & Assigns Task

1. Admin logs in → Token stored
2. Navigates to `/tasks/create`
3. `TaskCreate` component mounts → Fetches users (excluding admin)
4. Admin fills form:
   - Title: "Fix bug"
   - Description: "..."
   - Priority: "high"
   - Assign to: "user1"
5. Submit → `POST /api/tasks`
6. Backend:
   - Validates JWT token
   - Creates task with `createdBy: admin._id`, `assignedTo: user1._id`
   - Returns populated task
7. Frontend navigates to `/tasks`
8. TaskList fetches all tasks (admin sees everything)
9. Task appears in "HIGH" priority column (red border)

---

### Journey 2: Regular User Views & Updates Their Task

1. User1 logs in
2. Navigates to `/tasks`
3. Backend filters: `{ $or: [{ createdBy: user1._id }, { assignedTo: user1._id }] }`
4. User1 sees only their assigned tasks
5. Clicks status dropdown on "Fix bug" task
6. Selects "completed"
7. `PATCH /api/tasks/123/status { status: 'completed' }`
8. Backend checks: user1 is assignedTo → Authorized
9. Updates status in DB
10. Frontend re-fetches tasks
11. UI updates without page reload
12. Task shows "completed" badge

---

### Journey 3: Admin Manages Users

1. Admin logs in
2. Clicks "Users" in navbar (only visible to admin)
3. Navigates to `/users`
4. `UserList` component fetches users
5. Shows table with all users
6. Admin clicks "Add User"
7. Modal opens with form
8. Admin fills: username, email, password, role
9. Submit → `POST /api/users` (with `protect + admin` middleware)
10. Backend creates user
11. Frontend refreshes user list
12. New user appears in table

---

## 📊 Database Queries Examples

### Find Tasks for Regular User

```javascript
Task.find({
  $or: [
    { createdBy: "userId123" },
    { assignedTo: "userId123" }
  ],
  status: "pending"
})
.populate('createdBy', 'username email')
.populate('assignedTo', 'username email')
.sort({ createdAt: -1 })
.skip(0)
.limit(10)
```

### Find All Users Except Current

```javascript
User.find({
  _id: { $ne: "currentUserId" }
})
.select('-password')
```

### Check Duplicate User

```javascript
User.findOne({
  $or: [
    { email: "test@example.com" },
    { username: "testuser" }
  ]
})
```

---

## 🎯 Key Features Implementation

### 1. Pagination

**Backend:**
```javascript
const page = parseInt(req.query.page) || 1;
const limit = parseInt(req.query.limit) || 10;
const skip = (page - 1) * limit;

const tasks = await Task.find().skip(skip).limit(limit);
const total = await Task.countDocuments();

return {
  data: tasks,
  pagination: {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit)
  }
};
```

**Frontend:**
```jsx
<button 
  onClick={() => setFilters({...filters, page: filters.page + 1})}
  disabled={filters.page === pagination.pages}
>
  Next Page
</button>
```

---

### 2. AJAX Updates (No Page Reload)

**Key: Re-fetch data after mutation**

```javascript
const handleStatusChange = async (taskId, newStatus) => {
  await taskAPI.updateStatus(taskId, newStatus);
  fetchTasks();  // Re-fetch → Updates state → React re-renders
};
```

**No `window.location.reload()`** → Smooth UX

---

### 3. Color-Coded Priority Boards

**CSS Classes:**
```css
.priority-board.priority-high {
  border-top-color: #e74c3c;  /* Red */
}
.priority-board.priority-medium {
  border-top-color: #f39c12;  /* Yellow */
}
.priority-board.priority-low {
  border-top-color: #27ae60;  /* Green */
}
```

**Dynamic Assignment:**
```javascript
const getPriorityClass = (priority) => {
  const classes = {
    low: 'priority-low',
    medium: 'priority-medium',
    high: 'priority-high'
  };
  return classes[priority];
};
```

---

### 4. Role-Based UI

**Show/Hide based on role:**

```jsx
// Navbar
{user.role === 'admin' && (
  <Link to="/users">Users</Link>
)}

// Delete button
{(user.role === 'admin' || task.createdBy._id === user._id) && (
  <button onClick={handleDelete}>Delete</button>
)}

// Task list heading
<h1>
  {user.role === 'admin' ? 'All Tasks' : 'My Assigned Tasks'}
</h1>
```

---

## 🚀 Performance Optimizations

1. **Select specific fields**:
   ```javascript
   .select('-password')  // Exclude password
   .select('username email')  // Only username & email
   ```

2. **Populate only needed fields**:
   ```javascript
   .populate('createdBy', 'username email')  // Not all user data
   ```

3. **Pagination**:
   - Limit 10 tasks per page
   - Prevents loading thousands of tasks at once

4. **Indexes** (can be added):
   ```javascript
   // In Task model
   taskSchema.index({ createdBy: 1, assignedTo: 1 });
   taskSchema.index({ priority: 1, status: 1 });
   ```

---

## 🐛 Error Handling

### Backend Pattern

```javascript
try {
  // Database operation
  const task = await Task.findById(id);
  
  // Validation
  if (!task) {
    return res.status(404).json({ 
      success: false, 
      message: 'Task not found' 
    });
  }
  
  // Success
  res.json({ success: true, data: task });
  
} catch (error) {
  res.status(500).json({ 
    success: false, 
    message: error.message 
  });
}
```

### Frontend Pattern

```javascript
try {
  const response = await taskAPI.deleteTask(id);
  fetchTasks();  // Refresh on success
} catch (err) {
  alert(err.response?.data?.message || 'Operation failed');
}
```

---

## 📝 Summary

### Backend Responsibilities:
- Authentication & Authorization
- Data validation
- Database operations
- Business logic
- Security enforcement

### Frontend Responsibilities:
- User interface
- User input validation
- API communication
- State management
- Routing

### Database Responsibilities:
- Data persistence
- Data relationships (refs)
- Indexing
- Query optimization

---

**Total Files:**
- Backend: 12 files (models, controllers, routes, middleware, config)
- Frontend: 15 files (components, pages, context, services)
- Total: 27 core files

**Lines of Code:**
- Backend: ~1,200 lines
- Frontend: ~2,500 lines
- Total: ~3,700 lines

**Features Implemented:**
✅ Complete authentication system
✅ Role-based authorization
✅ CRUD operations for tasks & users
✅ Priority management with color coding
✅ Real-time updates (AJAX)
✅ Pagination
✅ Task assignment
✅ Admin panel

---

**End of Flow Documentation**
