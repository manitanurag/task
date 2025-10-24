# User Assignment & Task Management Guide

## 🎯 Task Assignment Feature Overview

The Task Management System includes a comprehensive user assignment system that allows authorized users to create, view, edit, delete tasks, and assign them to specific users.

---

## 👥 User Roles & Permissions

### **Regular User** 🧑
Can:
- ✅ View tasks assigned to them
- ✅ View tasks they created
- ✅ Create new tasks and assign to any user
- ✅ Edit their own tasks
- ✅ Delete their own tasks
- ✅ Update status of assigned tasks
- ✅ Change priority of their tasks

Cannot:
- ❌ View all tasks in the system
- ❌ Manage other users
- ❌ Delete tasks created by others

### **Admin User** 👨‍💼
Can do everything a regular user can, plus:
- ✅ View ALL tasks in the system
- ✅ Edit ANY task
- ✅ Delete ANY task
- ✅ Add new users to the system
- ✅ Remove users from the system
- ✅ Change user roles
- ✅ Reassign any task to any user

---

## 📋 How Task Assignment Works

### 1️⃣ **Creating and Assigning a Task**

When creating a new task:

1. Click **"+ Create Task"** button
2. Fill in the task details:
   - **Title** - What the task is about
   - **Description** - Detailed information
   - **Due Date** - When it should be completed
   - **Priority** - Low, Medium, High, or Urgent
   - **Assign To** - **REQUIRED** - Select a user from the dropdown

3. The dropdown shows:
   - Username
   - Email address
   - User role (admin/user)

4. Click **"Create Task"**

**Important:** You MUST assign the task to someone. You can assign it to:
- Yourself
- Another team member
- Any user in the system

---

### 2️⃣ **Viewing Assigned Tasks**

#### For Regular Users:
When you login, you see:
- **Tasks assigned to you** (where you are the assignedTo user)
- **Tasks you created** (where you are the creator)

#### For Admin Users:
When you login, you see:
- **ALL tasks in the system**
- Can filter by status and priority
- Can see who created and who is assigned to each task

---

### 3️⃣ **Task Card Information**

Each task card displays:

```
📌 Task Title                    [Status Badge]
───────────────────────────────────────────────
Description preview...

📅 Due Date: Oct 24, 2025

✍️ Created by: John Doe
👤 Assigned to: Jane Smith [ME]  ← Shows "ME" if it's you
```

**Visual Indicators:**
- **Purple badge** - Shows who created the task
- **Green badge** - Shows who is assigned
- **"ME" badge** - Indicates tasks assigned to you
- **Orange warning** - Shows unassigned tasks

---

### 4️⃣ **Reassigning Tasks**

To reassign a task to a different user:

1. Click on the task to view details
2. Click **"✏️ Edit Task"** button
3. Change the **"Assign To"** dropdown
4. Select new user from the list
5. Click **"Update Task"**

**Authorization:**
- Regular users can reassign their own tasks
- Admins can reassign any task

---

### 5️⃣ **User Management (Admin Only)**

Admins can manage users by:

1. Click **"Users"** in the navigation menu
2. View all users in the system

**Add New User:**
- Click **"+ Add User"**
- Enter username, email, password
- Select role (user or admin)
- Click **"Create"**

**Edit User:**
- Click **"Edit"** next to any user
- Update username, email, or role
- Click **"Update"**

**Delete User:**
- Click **"Delete"** next to any user
- Confirm deletion in dialog

---

## 🔐 Access Control Rules

### Task Visibility:
```javascript
Regular User sees:
  - Tasks where assignedTo = current user
  - Tasks where createdBy = current user

Admin sees:
  - ALL tasks in the system
```

### Edit Permission:
```javascript
Can edit if:
  - You are the creator (createdBy = you)
  - OR you are an admin
```

### Delete Permission:
```javascript
Can delete if:
  - You are the creator (createdBy = you)
  - OR you are an admin
```

### Status Update Permission:
```javascript
Can update status if:
  - Task is assigned to you (assignedTo = you)
  - OR you are the creator
  - OR you are an admin
```

---

## 📊 Task Assignment Workflow Example

### Scenario: Manager assigns task to team member

1. **Manager (Admin) logs in**
   - Sees all tasks in the system

2. **Creates new task:**
   ```
   Title: "Complete Project Report"
   Description: "Prepare Q4 financial report"
   Due Date: Oct 30, 2025
   Priority: High
   Assign To: "John Smith (john@company.com) - user"
   ```

3. **Task is created**
   - Manager can see it in their task list
   - John Smith can now see it in his task list

4. **John logs in**
   - Sees "Complete Project Report" with "ME" badge
   - Can update status to "completed" when done
   - Can see it was created by Manager

5. **John marks task as completed**
   - Status changes from "pending" to "completed"
   - Manager can see the update

---

## 🎨 Visual Color Coding

### Task Priority Colors:
- 🔴 **Urgent** - Red border (Critical tasks)
- 🟠 **High** - Orange border (Important tasks)
- 🟡 **Medium** - Yellow border (Normal tasks)
- 🔵 **Low** - Blue border (Nice-to-have tasks)

### Status Colors:
- 🟡 **Pending** - Yellow badge
- 🟢 **Completed** - Green badge

### User Assignment Colors:
- 🟣 **Created by** - Purple background
- 🟢 **Assigned to** - Green background
- 🟠 **Unassigned** - Orange background

---

## 🔍 Filtering Tasks

You can filter tasks by:

1. **Status Filter:**
   - All Status
   - Pending only
   - Completed only

2. **Priority Filter:**
   - All Priorities
   - Urgent only
   - High only
   - Medium only
   - Low only

Filters work with pagination!

---

## 📱 Quick Actions on Task Cards

From the task list, you can quickly:

1. **Change Status** - Dropdown to mark pending/completed
2. **Change Priority** - Dropdown to adjust priority
3. **Edit** - Opens edit form
4. **Delete** - Confirms and deletes (if authorized)

---

## 💡 Best Practices

### For Task Creators:
1. ✅ Always assign tasks to specific users
2. ✅ Set realistic due dates
3. ✅ Use appropriate priority levels
4. ✅ Write clear descriptions
5. ✅ Choose the right person for the task

### For Task Assignees:
1. ✅ Check your assigned tasks daily
2. ✅ Update status when making progress
3. ✅ Mark tasks completed when done
4. ✅ Communicate if you can't complete by due date

### For Admins:
1. ✅ Regularly review all tasks
2. ✅ Reassign tasks if needed
3. ✅ Monitor overdue tasks
4. ✅ Manage user accounts
5. ✅ Ensure tasks are properly distributed

---

## 🚀 Common Use Cases

### Use Case 1: Self-Assignment
```
Create task → Assign to yourself → Work on it → Mark completed
```

### Use Case 2: Team Assignment
```
Create task → Assign to team member → They work on it → They mark completed
```

### Use Case 3: Reassignment
```
Task assigned to User A → User A is busy → 
Admin/Creator reassigns to User B → User B completes it
```

### Use Case 4: Task Review
```
User completes task → Marks as completed → 
Admin reviews → Can reopen if needed (change status to pending)
```

---

## 🎓 Tutorial: First Time Setup

### Step 1: Create Admin User
```powershell
# In MongoDB shell
use taskmanagement
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### Step 2: Admin Adds Team Members
1. Login as admin
2. Go to "Users" page
3. Add each team member with:
   - Their name
   - Email
   - Temporary password (they should change it)
   - Role: "user"

### Step 3: Create First Task
1. Click "Create Task"
2. Fill in details
3. Assign to a team member
4. Submit

### Step 4: Team Member Works on Task
1. Team member logs in
2. Sees assigned task with "ME" badge
3. Works on it
4. Marks as completed when done

---

## 📞 Troubleshooting

### "I can't see any tasks"
- **Solution:** Make sure tasks are assigned to you, or you created them. Only admins see all tasks.

### "I can't edit a task"
- **Solution:** You can only edit tasks you created (unless you're an admin).

### "Assign To dropdown is empty"
- **Solution:** Admin needs to add users first. Go to Users page and add team members.

### "I can't delete a task"
- **Solution:** You can only delete tasks you created (unless you're an admin).

---

## 🎯 Summary

The Task Management System provides:
- ✅ **User Authentication** - Secure login/register
- ✅ **Role-Based Access** - Admin vs Regular users
- ✅ **Task Assignment** - Assign to specific users
- ✅ **Task Visibility** - See only relevant tasks
- ✅ **User Management** - Add/remove/edit users (admin)
- ✅ **Visual Indicators** - Clear color-coding
- ✅ **Real-time Updates** - AJAX-based interface
- ✅ **Authorization** - Proper access control

Users can only view and manage tasks they're involved with, while admins have full system access!

---

**Happy Task Managing! 🎉**
