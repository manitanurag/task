import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { taskAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import './TaskList.css';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    page: 1,
    limit: 10
  });
  const [pagination, setPagination] = useState({});
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await taskAPI.getTasks(filters);
      setTasks(response.data.data);
      setPagination(response.data.pagination);
      setError('');
    } catch (err) {
      setError('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await taskAPI.updateStatus(taskId, newStatus);
      fetchTasks();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handlePriorityChange = async (taskId, newPriority) => {
    try {
      await taskAPI.updatePriority(taskId, newPriority);
      fetchTasks();
    } catch (err) {
      alert('Failed to update priority');
    }
  };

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

  const getPriorityClass = (priority) => {
    const classes = {
      low: 'priority-low',
      medium: 'priority-medium',
      high: 'priority-high'
    };
    return classes[priority] || '';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const groupTasksByPriority = () => {
    return {
      high: tasks.filter(t => t.priority === 'high'),
      medium: tasks.filter(t => t.priority === 'medium'),
      low: tasks.filter(t => t.priority === 'low')
    };
  };

  const priorityGroups = groupTasksByPriority();

  if (loading && tasks.length === 0) {
    return <div className="loading">Loading tasks...</div>;
  }

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <div>
          <h1>Task Management</h1>
          <p className="subtitle">
            {user.role === 'admin' ? 'All Tasks' : 'My Assigned Tasks'} - 
            Logged in as: <strong>{user.username}</strong> ({user.role})
          </p>
        </div>
        <Link to="/tasks/create" className="btn-create">+ Create Task</Link>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filters">
        <select 
          value={filters.status} 
          onChange={(e) => setFilters({...filters, status: e.target.value, page: 1})}
          className="filter-select"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <select 
          value={filters.priority} 
          onChange={(e) => setFilters({...filters, priority: e.target.value, page: 1})}
          className="filter-select"
        >
          <option value="">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="priority-boards">
        {Object.entries(priorityGroups).map(([priority, priorityTasks]) => (
          <div key={priority} className={`priority-board ${getPriorityClass(priority)}`}>
            <h3 className="priority-title">
              {priority.toUpperCase()} ({priorityTasks.length})
            </h3>
            
            <div className="tasks-column">
              {priorityTasks.length === 0 ? (
                <p className="no-tasks">No {priority} priority tasks</p>
              ) : (
                priorityTasks.map(task => (
                  <div key={task._id} className="task-card">
                    <div className="task-header">
                      <Link to={`/tasks/${task._id}`} className="task-title">
                        {task.title}
                      </Link>
                      <span className={`status-badge ${task.status}`}>
                        {task.status}
                      </span>
                    </div>

                    <p className="task-description">{task.description.substring(0, 100)}...</p>
                    
                    <div className="task-meta">
                      <span className="due-date">📅 {formatDate(task.dueDate)}</span>
                    </div>
                    
                    <div className="task-users">
                      <span className="created-by" title="Created by">
                        ✍️ {task.createdBy.username}
                      </span>
                      {task.assignedTo && (
                        <span className="assigned-to" title="Assigned to">
                          👤 {task.assignedTo.username}
                          {task.assignedTo._id === user._id && 
                            <span className="badge-me">ME</span>
                          }
                        </span>
                      )}
                      {!task.assignedTo && (
                        <span className="unassigned">⚠️ Unassigned</span>
                      )}
                    </div>

                    <div className="task-actions">
                      <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(task._id, e.target.value)}
                        className="status-select"
                      >
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                      </select>

                      <select
                        value={task.priority}
                        onChange={(e) => handlePriorityChange(task._id, e.target.value)}
                        className="priority-select"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>

                      <Link to={`/tasks/edit/${task._id}`} className="btn-edit">
                        Edit
                      </Link>

                      {(user.role === 'admin' || task.createdBy._id === user._id) && (
                        <button onClick={() => handleDelete(task._id)} className="btn-delete">
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {pagination.pages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setFilters({...filters, page: filters.page - 1})}
            disabled={filters.page === 1}
            className="btn-page"
          >
            Previous
          </button>
          <span className="page-info">
            Page {pagination.page} of {pagination.pages}
          </span>
          <button
            onClick={() => setFilters({...filters, page: filters.page + 1})}
            disabled={filters.page === pagination.pages}
            className="btn-page"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskList;
