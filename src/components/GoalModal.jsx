import React, { useState, useEffect } from 'react'
import { X, Target, Calendar } from 'lucide-react'

export default function GoalModal({ isOpen, onClose, onSave, goal }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [target, setTarget] = useState(1)
  const [progress, setProgress] = useState(0)
  const [deadline, setDeadline] = useState('')

  // Update inputs when editing or creating
  useEffect(() => {
    if (goal) {
      setTitle(goal.title || '');
      setDescription(goal.description || '');
      setPriority(goal.priority || 'medium');
      setTarget(goal.target || 1);
      setProgress(goal.progress || 0);
      setDeadline(goal.deadline || '');
    } else {
      setTitle('');
      setDescription('');
      setPriority('medium');
      setTarget(1);
      setProgress(0);
      
      const offset = new Date().getTimezoneOffset();
      const localDate = new Date(Date.now() - (offset * 60 * 1000));
      setDeadline(localDate.toISOString().split('T')[0]);
    }
  }, [goal, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      id: goal ? goal.id : undefined,
      title: title.trim(),
      description: description.trim(),
      priority,
      target: parseInt(target, 10) || 1,
      progress: parseInt(progress, 10) || 0,
      deadline,
      completed: (parseInt(progress, 10) || 0) >= (parseInt(target, 10) || 1)
    });
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        <div className="modal-header">
          <h2>{goal ? 'Edit Goal' : 'Establish New Goal'}</h2>
          <button className="btn-icon-only text-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            
            {/* Goal Title */}
            <div className="form-group">
              <label className="form-label" htmlFor="goal-title-input">Goal Title *</label>
              <input
                id="goal-title-input"
                type="text"
                className="form-input"
                placeholder="e.g., Complete project mockup"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                autoFocus
              />
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label" htmlFor="goal-desc-input">Goal Description</label>
              <textarea
                id="goal-desc-input"
                className="form-input"
                placeholder="List major requirements or notes..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                style={{ resize: 'none' }}
              />
            </div>

            {/* Priority */}
            <div className="form-group">
              <label className="form-label" htmlFor="goal-priority-select">Priority</label>
              <select
                id="goal-priority-select"
                className="form-input"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {/* Row: Target & Progress */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="goal-target-input">Target (e.g. Hours, Pages, Items)</label>
                <input
                  id="goal-target-input"
                  type="number"
                  className="form-input"
                  min="1"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="goal-progress-input">Current Progress</label>
                <input
                  id="goal-progress-input"
                  type="number"
                  className="form-input"
                  min="0"
                  max={target}
                  value={progress}
                  onChange={(e) => setProgress(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Deadline */}
            <div className="form-group">
              <label className="form-label" htmlFor="goal-deadline-input">Deadline Date</label>
              <input
                id="goal-deadline-input"
                type="date"
                className="form-input"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
              />
            </div>

          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {goal ? 'Save Goal' : 'Establish Goal'}
            </button>
          </div>
        </form>

      </div>
    </div>
  )
}
