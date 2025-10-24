# Admin User Setup Guide

## Admin Registration

System mein ab admin user bana sakte ho registration page se!

### Steps to Create Admin User:

1. **Registration Page pe jao:**
   - Frontend: `http://localhost:3000/register`

2. **Form fill karo:**
   - Username: Enter karo (e.g., `admin`)
   - Email: Valid email enter karo (e.g., `admin@example.com`)
   - Password: Strong password (min 6 characters)
   - Confirm Password: Same password repeat karo
   - **Account Type**: Dropdown se **"Admin"** select karo
   - **Admin Code**: `ADMIN2025` enter karo

3. **Register button click karo**

4. **Automatically login ho jayega** aur admin access mil jayega!

## Admin Code

🔐 **Admin Registration Code:** `ADMIN2025`

⚠️ **Security Note:** 
- Ye code sirf admin users ko dena
- Production environment mein isko environment variable se manage karna chahiye
- Regularly change karna chahiye

## Admin Features

Admin user ke paas ye features honge:

### ✅ Full Task Access:
- Sabhi users ke tasks dekh sakte ho
- Kisi bhi task ko edit/delete kar sakte ho
- Tasks ko kisi bhi user ko assign kar sakte ho

### ✅ User Management:
- **Users** menu option dikhega navbar mein (only admin)
- Naye users add kar sakte ho
- Existing users edit kar sakte ho
- Users delete kar sakte ho
- User roles change kar sakte ho (user ↔ admin)

### ✅ Task Management:
- Tasks create karo aur assign karo
- Priority change karo (High, Medium, Low)
- Status update karo (Pending, Completed)
- Task details dekho with full information

## Regular User Registration

Regular users ke liye:
1. Registration page pe jao
2. Form fill karo
3. **Account Type**: "Regular User" select karo (default)
4. Admin code ki zaroorat nahi
5. Register button click karo

## Testing Admin Account

Admin account test karne ke liye:

```
Username: admin
Email: admin@example.com
Password: admin123
Admin Code: ADMIN2025
```

## User vs Admin Comparison

| Feature | Regular User | Admin User |
|---------|-------------|------------|
| View own tasks | ✅ Yes | ✅ Yes |
| View all tasks | ❌ No | ✅ Yes |
| Create tasks | ✅ Yes | ✅ Yes |
| Edit own tasks | ✅ Yes | ✅ Yes |
| Edit any task | ❌ No | ✅ Yes |
| Delete own tasks | ✅ Yes | ✅ Yes |
| Delete any task | ❌ No | ✅ Yes |
| View users list | ✅ Yes (for assignment) | ✅ Yes |
| Manage users (CRUD) | ❌ No | ✅ Yes |
| Access Users page | ❌ No | ✅ Yes |

## Visual Indicators

### Navbar Menu:
**Regular User:**
```
Task Management | Tasks | Create Task | Logout
```

**Admin User:**
```
Task Management | Tasks | Create Task | Users | Logout
```

### Task List Page:
**Regular User:**
- "My Assigned Tasks" heading
- Can only delete own tasks

**Admin User:**
- "All Tasks" heading
- Can delete any task
- Extra controls visible

## Environment Variable (Production)

Production environment ke liye, `.env` file mein add karo:

```env
# Backend .env
ADMIN_REGISTRATION_CODE=your-secure-admin-code-here
```

Backend code update (optional):
```javascript
// In authController.js
const ADMIN_CODE = process.env.ADMIN_REGISTRATION_CODE || 'ADMIN2025';
```

Frontend code update (optional):
```javascript
// In Register.jsx
const ADMIN_CODE = process.env.REACT_APP_ADMIN_CODE || 'ADMIN2025';
```

## Security Best Practices

1. **Change Admin Code Regularly**
   - Production mein strong code use karo
   - Minimum 12 characters recommended
   - Special characters include karo

2. **Limit Admin Access**
   - Sirf trusted users ko admin banao
   - Admin credentials securely store karo
   - Regular password changes enforce karo

3. **Monitor Admin Actions**
   - Admin activities log karo (future enhancement)
   - Audit trail maintain karo
   - Suspicious activity track karo

## Troubleshooting

### Problem: "Invalid admin code" error
**Solution:** Ensure you're entering exactly `ADMIN2025` (case-sensitive)

### Problem: Admin code field not showing
**Solution:** Make sure "Admin" is selected in Account Type dropdown

### Problem: Registered as user instead of admin
**Solution:** Re-register with correct admin code or ask existing admin to promote your account via Users page

### Problem: Users menu not visible
**Solution:** Check your role in profile. Only admin users can see Users menu.

## Quick Start Commands

```bash
# Start Backend
cd backend
npm run dev

# Start Frontend (new terminal)
cd frontend
npm start

# Open Browser
http://localhost:3000/register
```

## First Time Setup

1. **Create First Admin:**
   ```
   Visit: http://localhost:3000/register
   Username: admin
   Email: admin@example.com
   Password: admin123
   Account Type: Admin
   Admin Code: ADMIN2025
   ```

2. **Login as Admin:**
   ```
   Visit: http://localhost:3000/login
   Email: admin@example.com
   Password: admin123
   ```

3. **Add Other Users:**
   - Go to Users page
   - Click "Add User"
   - Fill details and create

4. **Create Tasks:**
   - Go to Tasks page
   - Click "Create Task"
   - Assign to users

---

**Version:** 1.0  
**Last Updated:** October 24, 2025  
**Status:** Ready for Use ✅
