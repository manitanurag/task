import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { taskAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext.jsx';
import './TaskDetail.css';

const TaskDetail = () => {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      const response = await taskAPI.getTask(id);
      setTask(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch task details');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await taskAPI.updateStatus(id, newStatus);
      fetchTask();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: '#27ae60',
      medium: '#f39c12',
      high: '#e74c3c'
    };
    return colors[priority] || '#95a5a6';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading task details...</div>;
  }

  if (error || !task) {
    return (
      <div className="error-container">
        <div className="error-message">{error || 'Task not found'}</div>
        <Link to="/tasks" className="btn-back">← Back to Tasks</Link>
      </div>
    );
  }

  return (
    <div className="task-detail-container">
      <div className="task-detail-header">
        <Link to="/tasks" className="btn-back">← Back to Tasks</Link>
        <div className="header-actions">
          {(user.role === 'admin' || task.createdBy._id === user._id) && (
            <Link to={`/tasks/edit/${task._id}`} className="btn-edit">
              ✏️ Edit Task
            </Link>
          )}
        </div>
      </div>

      <div className="task-detail-card">
        <div className="task-detail-title-section">
          <h1>{task.title}</h1>
          <span 
            className="priority-badge" 
            style={{ backgroundColor: getPriorityColor(task.priority) }}
          >
            {task.priority.toUpperCase()}
          </span>
        </div>

        <div className="task-detail-meta">
          <div className="meta-item">
            <span className="meta-label">Status:</span>
            <span className={`status-badge ${task.status}`}>
              {task.status}
            </span>
          </div>

          <div className="meta-item">
            <span className="meta-label">Due Date:</span>
            <span className="meta-value">📅 {formatDate(task.dueDate)}</span>
          </div>

          <div className="meta-item">
            <span className="meta-label">Created By:</span>
            <span className="meta-value">👤 {task.createdBy.username} ({task.createdBy.email})</span>
          </div>

          {task.assignedTo ? (
            <div className="meta-item">
              <span className="meta-label">Assigned To:</span>
              <span className="meta-value assigned-user">
                👥 {task.assignedTo.username} ({task.assignedTo.email})
                {task.assignedTo._id === user._id && 
                  <span className="badge-me-detail">YOU</span>
                }
              </span>
            </div>
          ) : (
            <div className="meta-item">
              <span className="meta-label">Assigned To:</span>
              <span className="meta-value unassigned-detail">⚠️ Not Assigned</span>
            </div>
          )}

          <div className="meta-item">
            <span className="meta-label">Created:</span>
            <span className="meta-value">{formatDate(task.createdAt)}</span>
          </div>

          <div className="meta-item">
            <span className="meta-label">Last Updated:</span>
            <span className="meta-value">{formatDate(task.updatedAt)}</span>
          </div>
        </div>

        <div className="task-description-section">
          <h3>Description</h3>
          <p className="task-description">{task.description}</p>
        </div>

        <div className="task-actions-section">
          {task.status === 'pending' ? (
            <button 
              onClick={() => handleStatusChange('completed')}
              className="btn-complete"
            >
              ✓ Mark as Completed
            </button>
          ) : (
            <button 
              onClick={() => handleStatusChange('pending')}
              className="btn-pending"
            >
              ↺ Mark as Pending
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
