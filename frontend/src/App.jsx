import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import TaskList from './pages/TaskList.jsx';
import TaskDetail from './pages/TaskDetail.jsx';
import TaskCreate from './pages/TaskCreate.jsx';
import TaskEdit from './pages/TaskEdit.jsx';
import UserList from './pages/UserList.jsx';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/tasks" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              <Route path="/tasks" element={
                <PrivateRoute>
                  <TaskList />
                </PrivateRoute>
              } />
              
              <Route path="/tasks/create" element={
                <PrivateRoute>
                  <TaskCreate />
                </PrivateRoute>
              } />
              
              <Route path="/tasks/:id" element={
                <PrivateRoute>
                  <TaskDetail />
                </PrivateRoute>
              } />
              
              <Route path="/tasks/edit/:id" element={
                <PrivateRoute>
                  <TaskEdit />
                </PrivateRoute>
              } />
              
              <Route path="/users" element={
                <PrivateRoute>
                  <UserList />
                </PrivateRoute>
              } />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
