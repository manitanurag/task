# Quick Setup Guide

## 🚀 Getting Started

### Step 1: Install Backend Dependencies
```powershell
cd "c:\Users\anura\OneDrive\Desktop\magnet brains\task-management-system\backend"
npm install
```

### Step 2: Setup Environment Variables
```powershell
# Create .env file from example
copy .env.example .env

# Edit .env and update:
# - MONGO_URI (your MongoDB connection string)
# - JWT_SECRET (a random secret key)
```

### Step 3: Start Backend Server
```powershell
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

Backend will run on: **http://localhost:5000**

---

### Step 4: Install Frontend Dependencies
```powershell
# Open a new terminal
cd "c:\Users\anura\OneDrive\Desktop\magnet brains\task-management-system\frontend"
npm install
```

### Step 5: Start React App
```powershell
npm start
```

Frontend will run on: **http://localhost:3000**

---

## 📦 MongoDB Setup Options

### Option 1: Local MongoDB
1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/taskmanagement`

### Option 2: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/atlas
2. Create a free cluster
3. Get connection string and update in `.env`

---

## 👤 Create Admin User

After registering a user, make them admin:

### Method 1: Using MongoDB Shell
```javascript
use taskmanagement
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)
```

### Method 2: Using MongoDB Compass
1. Connect to your database
2. Find the `users` collection
3. Edit the user document
4. Change `role` field from `"user"` to `"admin"`

---

## 🎨 Features Overview

### For All Users:
- ✅ Register and Login
- ✅ View assigned tasks
- ✅ Create new tasks
- ✅ Edit own tasks
- ✅ Delete own tasks
- ✅ Update task status (pending/completed)
- ✅ Change task priority
- ✅ View task details

### For Admin Users:
- ✅ All user features
- ✅ View all tasks
- ✅ Manage all users
- ✅ Create/Edit/Delete any user
- ✅ Assign tasks to any user

---

## 🎯 Priority Colors

Tasks are color-coded by priority:
- 🔴 **Urgent** - Red
- 🟠 **High** - Orange  
- 🟡 **Medium** - Yellow
- 🔵 **Low** - Blue

---

## 🛠️ Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `.env` file exists with correct values
- Check if port 5000 is available

### Frontend won't start
- Check if port 3000 is available
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -r node_modules; npm install`

### Can't login
- Check if backend is running
- Verify MongoDB connection
- Check browser console for errors

### CORS errors
- Make sure backend is running on port 5000
- Check `proxy` setting in frontend/package.json

---

## 📝 Testing the App

1. **Register** a new user at http://localhost:3000/register
2. **Login** with your credentials
3. **Create tasks** with different priorities
4. **Move tasks** between priority lists
5. **Mark tasks** as completed
6. **Test admin features** after making your user an admin

---

## 🔒 Security Notes

- Never commit `.env` file to version control
- Change `JWT_SECRET` to a strong random value in production
- Use HTTPS in production
- Keep dependencies updated

---

## 📚 API Documentation

Backend API is available at: http://localhost:5000/api

### Test API Health
```powershell
curl http://localhost:5000
```

Should return: `{"message":"Task Management System API"}`

---

## 🎓 Project Structure

**Backend (MVC Pattern):**
- **Models** - Database schemas (User, Task)
- **Views** - JSON responses
- **Controllers** - Business logic
- **Routes** - API endpoints
- **Middleware** - Authentication, error handling

**Frontend (React):**
- **Components** - Reusable UI components
- **Pages** - Full page components
- **Context** - Global state management
- **Services** - API calls

---

## ✅ All Requirements Met

1. ✅ Task Creation with title, description, due date, and priority
2. ✅ Task List with pagination and AJAX
3. ✅ Task Details page
4. ✅ Task Editing functionality
5. ✅ Task Deletion with confirmation dialog
6. ✅ Task Status Update (pending/completed)
7. ✅ User Authentication (register/login)
8. ✅ Priority Management with color-coding
9. ✅ Clean MVC architecture
10. ✅ MERN Stack (MongoDB, Express, React, Node.js)

---

Happy Coding! 🚀
