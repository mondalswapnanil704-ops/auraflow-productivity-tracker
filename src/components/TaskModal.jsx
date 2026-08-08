import React, { useState, useEffect } from 'react'
import { X, Calendar, Clock, AlertCircle } from 'lucide-react'

export default function TaskModal({ 
  isOpen, 
  onClose, 
  onSave, 
  task, 
  categories, 
  settings,
  defaultDate 
}) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [category, setCategory] = useState('Work')
  const [date, setDate] = useState('')
  const [dueTime, setDueTime] = useState('')
  const [duration, setDuration] = useState('')
  const [status, setStatus] = useState('not_started')
  
  // Set form values based on whether we are editing a task or creating a new one
  useEffect(() => {
    if (task) {
      setName(task.name || '');
      setDescription(task.description || '');
      setPriority(task.priority || 'medium');
      setCategory(task.category || 'Work');
      setDate(task.date || '');
      setDueTime(task.dueTime || '');
      setDuration(task.duration || '');
      setStatus(task.status || 'not_started');
    } else {
      setName('');
      setDescription('');
      setPriority(settings.defaultPriority || 'medium');
      setCategory(categories[0] || 'Work');
      
      // Default to target date passed or today
      if (defaultDate) {
        setDate(defaultDate);
      } else {
        const offset = new Date().getTimezoneOffset();
        const localDate = new Date(Date.now() - (offset * 60 * 1000));
        setDate(localDate.toISOString().split('T')[0]);
      }
      
      setDueTime('');
      setDuration('');
      setStatus('not_started');
    }
  }, [task, isOpen, settings, categories, defaultDate]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      id: task ? task.id : undefined,
      name: name.trim(),
      description: description.trim(),
      priority,
      category,
      date,
      dueTime: dueTime || undefined,
      duration: duration.trim() || undefined,
      status,
      completed: status === 'completed'
    });
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        <div className="modal-header">
          <h2>{task ? 'Edit Task' : 'Schedule New Task'}</h2>
          <button className="btn-icon-only text-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            
            {/* Task Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="task-name-input">Task Title *</label>
              <input
                id="task-name-input"
                type="text"
                className="form-input"
                placeholder="e.g., Code dashboard layouts"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoFocus
              />
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label" htmlFor="task-desc-input">Description</label>
              <textarea
                id="task-desc-input"
                className="form-input"
                placeholder="Details or subtasks..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                style={{ resize: 'none' }}
              />
            </div>

            {/* Row: Priority & Category */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="task-priority-select">Priority</label>
                <select
                  id="task-priority-select"
                  className="form-input"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="task-category-select">Category</label>
                <select
                  id="task-category-select"
                  className="form-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row: Date & Status */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="task-date-input">Schedule Date</label>
                <input
                  id="task-date-input"
                  type="date"
                  className="form-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="task-status-select">Status</label>
                <select
                  id="task-status-select"
                  className="form-input"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="not_started">Not Started</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            {/* Row: Due Time & Duration */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="task-time-input">Due Time</label>
                <input
                  id="task-time-input"
                  type="time"
                  className="form-input"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="task-duration-input">Duration (e.g., 1h, 45m)</label>
                <input
                  id="task-duration-input"
                  type="text"
                  className="form-input"
                  placeholder="e.g., 2h"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>
            </div>

          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>

      </div>
    </div>
  )
}
