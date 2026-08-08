import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  ArrowUpDown, 
  Calendar, 
  Clock, 
  Trash2, 
  Edit3, 
  AlertCircle,
  Briefcase,
  BookOpen,
  User,
  Heart,
  Activity,
  Layers,
  HelpCircle,
  CheckCircle2,
  PlayCircle,
  Circle
} from 'lucide-react'

const categoryIcons = {
  Work: Briefcase,
  Study: BookOpen,
  Personal: User,
  Health: Heart,
  Exercise: Activity,
  Projects: Layers,
  Other: HelpCircle
}

export default function TasksView({ 
  tasks, 
  categories, 
  onToggleTask, 
  onDeleteTask, 
  onEditTask, 
  onOpenTaskModal,
  onChangeTaskStatus
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState('date') // 'date' | 'priority' | 'alphabetical'

  // Get local timezone YYYY-MM-DD
  const getLocalDateString = () => {
    const d = new Date();
    const offset = d.getTimezoneOffset();
    const localDate = new Date(d.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
  }
  const todayStr = getLocalDateString();

  // Helper to determine if task is overdue
  const isOverdue = (task) => {
    if (task.completed || task.status === 'completed') return false;
    return task.date < todayStr;
  };

  // Helper for priority ranking in sorting
  const getPriorityWeight = (priority) => {
    switch (priority) {
      case 'high': return 3;
      case 'medium': return 2;
      case 'low': return 1;
      default: return 0;
    }
  };

  // Search, filter and sort tasks
  const filteredTasks = tasks
    .filter(task => {
      const matchesSearch = 
        task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = 
        statusFilter === 'all' || 
        (statusFilter === 'completed' && task.completed) ||
        (statusFilter === 'in_progress' && !task.completed && task.status === 'in_progress') ||
        (statusFilter === 'not_started' && !task.completed && task.status === 'not_started') ||
        (statusFilter === 'overdue' && isOverdue(task));

      const matchesPriority = 
        priorityFilter === 'all' || 
        task.priority === priorityFilter;

      const matchesCategory = 
        categoryFilter === 'all' || 
        task.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        // Sort by date, then by due time
        const dateCompare = a.date.localeCompare(b.date);
        if (dateCompare !== 0) return dateCompare;
        return (a.dueTime || '99:99').localeCompare(b.dueTime || '99:99');
      }
      if (sortBy === 'priority') {
        return getPriorityWeight(b.priority) - getPriorityWeight(a.priority);
      }
      if (sortBy === 'alphabetical') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

  // Date formatter helper
  const formatDateLabel = (dateStr) => {
    if (dateStr === todayStr) return 'Today';
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (dateStr === yesterday) return 'Yesterday';
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    if (dateStr === tomorrow) return 'Tomorrow';
    
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="tasks-view animate-fade-in">
      
      {/* Header section */}
      <header className="tasks-header flex-between">
        <div>
          <h1>Task Vault</h1>
          <p className="text-secondary">Organize, filter, and crush your daily duties.</p>
        </div>
        <button className="btn btn-primary" onClick={() => onOpenTaskModal()}>
          <Plus size={16} /> Add Task
        </button>
      </header>

      {/* Toolbar for search, filter & sorting */}
      <section className="glass-card toolbar-card">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search tasks by name or description..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters-grid">
          
          <div className="filter-item">
            <label className="filter-label"><Filter size={12} /> Status</label>
            <select 
              className="form-input filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="not_started">Not Started</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="overdue">⚠️ Overdue</option>
            </select>
          </div>

          <div className="filter-item">
            <label className="filter-label"><Filter size={12} /> Priority</label>
            <select 
              className="form-input filter-select"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="all">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="filter-item">
            <label className="filter-label"><Filter size={12} /> Category</label>
            <select 
              className="form-input filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-item">
            <label className="filter-label"><ArrowUpDown size={12} /> Sort By</label>
            <select 
              className="form-input filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="date">Date & Deadline</option>
              <option value="priority">Priority (High-to-Low)</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>

        </div>
      </section>

      {/* Tasks listing area */}
      <section className="tasks-grid">
        {filteredTasks.length === 0 ? (
          <div className="empty-state glass-card">
            <Search size={48} />
            <h2>No tasks found</h2>
            <p>Try modifying your search queries or filter choices.</p>
          </div>
        ) : (
          filteredTasks.map(task => {
            const CatIcon = categoryIcons[task.category] || HelpCircle
            const isTaskOverdue = isOverdue(task)
            
            return (
              <div 
                key={task.id} 
                className={`task-card glass-card ${task.completed ? 'completed-task-card' : ''} ${isTaskOverdue ? 'overdue-task-card' : ''}`}
              >
                <div className="task-card-header flex-between">
                  {/* Status Dropdown Indicator */}
                  <div className="status-dropdown-wrapper">
                    <select 
                      className={`status-indicator-select status-${task.status}`}
                      value={task.status}
                      onChange={(e) => onChangeTaskStatus(task.id, e.target.value)}
                    >
                      <option value="not_started">⚪ Not Started</option>
                      <option value="in_progress">🔵 In Progress</option>
                      <option value="completed">🟢 Completed</option>
                    </select>
                  </div>

                  <div className="task-actions-row flex-align-center">
                    {isTaskOverdue && (
                      <span className="overdue-tag flex-align-center animate-pulse">
                        <AlertCircle size={12} />
                        Overdue
                      </span>
                    )}
                    <span className={`badge badge-${task.priority}`}>
                      {task.priority}
                    </span>
                    <button className="btn-icon-only text-button" onClick={() => onEditTask(task)}>
                      <Edit3 size={14} />
                    </button>
                    <button className="btn-icon-only text-button text-danger" onClick={() => {
                      if (confirm("Permanently delete this task?")) onDeleteTask(task.id);
                    }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="task-card-body">
                  <label className="checkbox-container">
                    <input 
                      type="checkbox" 
                      checked={task.completed} 
                      onChange={() => onToggleTask(task.id)} 
                    />
                    <span className="checkmark"></span>
                    <h3 className="task-card-title">{task.name}</h3>
                  </label>
                  
                  {task.description && (
                    <p className="task-card-desc">{task.description}</p>
                  )}
                </div>

                <div className="task-card-footer flex-between">
                  <div className="task-footer-left flex-align-center">
                    <span className="task-footer-pill flex-align-center">
                      <Calendar size={12} />
                      {formatDateLabel(task.date)}
                    </span>
                    {task.dueTime && (
                      <span className="task-footer-pill flex-align-center">
                        <Clock size={12} />
                        {task.dueTime}
                      </span>
                    )}
                    {task.duration && (
                      <span className="task-footer-pill">
                        ⏳ {task.duration}
                      </span>
                    )}
                  </div>
                  
                  <span className="task-footer-pill flex-align-center task-cat-pill">
                    <CatIcon size={12} />
                    {task.category}
                  </span>
                </div>
              </div>
            )
          })
        )}
      </section>

      {/* Styled JSX for TasksView */}
      <style>{`
        .tasks-view {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .tasks-header h1 {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .toolbar-card {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          padding: 1.25rem !important;
        }

        .search-box {
          position: relative;
          width: 100%;
        }

        .search-box input {
          width: 100%;
          background: rgba(0, 0, 0, 0.25);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 0.8rem 1rem 0.8rem 2.75rem;
          color: var(--text-primary);
          outline: none;
          font-size: 0.95rem;
          transition: border-color var(--transition-fast);
        }

        .search-box input:focus {
          border-color: var(--primary);
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .filters-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        @media (max-width: 800px) {
          .filters-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .filters-grid {
            grid-template-columns: 1fr;
          }
        }

        .filter-item {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .filter-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .filter-select {
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
          background: rgba(0,0,0,0.15);
        }

        .tasks-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }

        @media (max-width: 900px) {
          .tasks-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Task Card styling */
        .task-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding: 1.25rem !important;
        }

        .completed-task-card {
          background: rgba(0, 0, 0, 0.12) !important;
          border-color: rgba(16, 185, 129, 0.1) !important;
        }

        .overdue-task-card {
          border-color: rgba(239, 68, 68, 0.3) !important;
          box-shadow: 0 4px 15px rgba(239, 68, 68, 0.05) !important;
        }

        .overdue-tag {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--danger);
          background: rgba(239, 68, 68, 0.1);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        .status-indicator-select {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 0.25rem 0.5rem;
          font-size: 0.8rem;
          color: var(--text-primary);
          outline: none;
          cursor: pointer;
        }

        .status-indicator-select:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .task-card-title {
          font-family: 'Outfit', sans-serif;
          font-weight: 600;
          font-size: 1.15rem;
          color: var(--text-primary);
          margin-left: 0.75rem;
          line-height: 1.3;
        }

        .task-card-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-top: 0.5rem;
          padding-left: 1.85rem;
          line-height: 1.45;
        }

        .task-card-footer {
          margin-top: auto;
          border-top: 1px solid var(--border-color);
          padding-top: 0.75rem;
        }

        .task-footer-left {
          flex-wrap: wrap;
        }

        .task-footer-pill {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-sm);
          font-size: 0.72rem;
          color: var(--text-secondary);
        }

        .task-cat-pill {
          background: rgba(99, 102, 241, 0.05);
          color: var(--primary);
          border-color: rgba(99, 102, 241, 0.1);
        }
      `}</style>
    </div>
  )
}
