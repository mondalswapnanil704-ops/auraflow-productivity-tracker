import React, { useState } from 'react'
import { 
  Plus, 
  Minus, 
  Target, 
  Calendar, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react'

export default function GoalsView({ 
  goals, 
  onToggleGoal, 
  onDeleteGoal, 
  onEditGoal, 
  onUpdateGoalProgress,
  onOpenGoalModal 
}) {
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all') // 'all' | 'completed' | 'active' | 'overdue'

  // Get local timezone YYYY-MM-DD
  const getLocalDateString = () => {
    const d = new Date();
    const offset = d.getTimezoneOffset();
    const localDate = new Date(d.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
  }
  const todayStr = getLocalDateString();

  const isOverdue = (goal) => {
    if (goal.completed) return false;
    return goal.deadline && goal.deadline < todayStr;
  }

  const filteredGoals = goals.filter(goal => {
    const matchesPriority = priorityFilter === 'all' || goal.priority === priorityFilter;
    const matchesStatus = 
      statusFilter === 'all' ||
      (statusFilter === 'completed' && goal.completed) ||
      (statusFilter === 'active' && !goal.completed && !isOverdue(goal)) ||
      (statusFilter === 'overdue' && isOverdue(goal));

    return matchesPriority && matchesStatus;
  });

  const formatDate = (dateStr) => {
    if (!dateStr) return 'No deadline';
    if (dateStr === todayStr) return 'Today';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  return (
    <div className="goals-view animate-fade-in">
      
      {/* Header */}
      <header className="goals-header flex-between">
        <div>
          <h1>Strategic Goals</h1>
          <p className="text-secondary">Set milestones, monitor step-by-step progress, and build your streaks.</p>
        </div>
        <button className="btn btn-primary" onClick={() => onOpenGoalModal()}>
          <Plus size={16} /> Add Goal
        </button>
      </header>

      {/* Toolbar filters */}
      <section className="glass-card goals-toolbar">
        <div className="goals-filters">
          
          <div className="filter-group">
            <label className="filter-label">Priority</label>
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

          <div className="filter-group">
            <label className="filter-label">Status</label>
            <select 
              className="form-input filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="overdue">⚠️ Overdue</option>
            </select>
          </div>

        </div>
      </section>

      {/* Goals Grid Layout */}
      <section className="goals-grid">
        {filteredGoals.length === 0 ? (
          <div className="empty-state glass-card">
            <Target size={48} />
            <h2>No goals found</h2>
            <p>Ready to level up? Set a new goal to track your success.</p>
            <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => onOpenGoalModal()}>
              <Plus size={16} /> Create Goal
            </button>
          </div>
        ) : (
          filteredGoals.map(goal => {
            const goalPercent = goal.target > 0 ? Math.min(Math.round((goal.progress / goal.target) * 100), 100) : (goal.completed ? 100 : 0);
            const goalIsOverdue = isOverdue(goal);

            return (
              <div 
                key={goal.id} 
                className={`goal-card-full glass-card ${goal.completed ? 'goal-completed-card' : ''} ${goalIsOverdue ? 'goal-overdue-card' : ''}`}
              >
                
                <div className="goal-card-header flex-between">
                  <div className="goal-check-title">
                    <label className="checkbox-container">
                      <input 
                        type="checkbox" 
                        checked={goal.completed} 
                        onChange={() => onToggleGoal(goal.id)} 
                      />
                      <span className="checkmark"></span>
                      <h3 className="goal-title">{goal.title}</h3>
                    </label>
                  </div>

                  <div className="goal-actions-row flex-align-center">
                    {goalIsOverdue && (
                      <span className="overdue-tag flex-align-center animate-pulse">
                        <AlertCircle size={12} /> Overdue
                      </span>
                    )}
                    <span className={`badge badge-${goal.priority}`}>
                      {goal.priority}
                    </span>
                    <button className="btn-icon-only text-button" onClick={() => onEditGoal(goal)}>
                      <Edit3 size={14} />
                    </button>
                    <button className="btn-icon-only text-button text-danger" onClick={() => {
                      if (confirm("Delete this goal permanently?")) onDeleteGoal(goal.id);
                    }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="goal-card-body">
                  {goal.description && <p className="goal-description">{goal.description}</p>}
                  
                  {/* Progress visualization & controls */}
                  <div className="goal-progress-container">
                    <div className="progress-bar-details flex-between">
                      <span className="progress-metric">
                        Progress: <strong>{goal.progress}</strong> / <strong>{goal.target}</strong>
                      </span>
                      <span className="progress-percentage">{goalPercent}%</span>
                    </div>

                    <div className="goal-progress-bar-track">
                      <div 
                        className="goal-progress-bar-fill" 
                        style={{ 
                          width: `${goalPercent}%`,
                          background: goal.completed ? 'var(--success)' : 'linear-gradient(90deg, var(--primary), #8b5cf6)'
                        }}
                      ></div>
                    </div>

                    {/* Quick increment buttons */}
                    {!goal.completed && (
                      <div className="progress-tweaker flex-align-center">
                        <button 
                          className="btn-icon-only btn-secondary progress-tweak-btn"
                          disabled={goal.progress <= 0}
                          onClick={() => onUpdateGoalProgress(goal.id, -1)}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="tweaker-label">Adjust Progress</span>
                        <button 
                          className="btn-icon-only btn-secondary progress-tweak-btn"
                          disabled={goal.progress >= goal.target}
                          onClick={() => onUpdateGoalProgress(goal.id, 1)}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="goal-card-footer flex-between">
                  <span className="goal-footer-pill flex-align-center">
                    <Calendar size={12} />
                    Deadline: {formatDate(goal.deadline)}
                  </span>
                  
                  {goal.completed && (
                    <span className="success-tag flex-align-center">
                      <CheckCircle2 size={12} /> Goal Achieved
                    </span>
                  )}
                </div>

              </div>
            )
          })
        )}
      </section>

      {/* Styled JSX */}
      <style>{`
        .goals-view {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .goals-header h1 {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .goals-toolbar {
          padding: 1rem 1.5rem !important;
        }

        .goals-filters {
          display: flex;
          gap: 1.5rem;
        }

        @media (max-width: 640px) {
          .goals-filters {
            flex-direction: column;
            gap: 1rem;
          }
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          min-width: 180px;
        }

        .goals-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 1024px) {
          .goals-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Goal Card */
        .goal-card-full {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          padding: 1.5rem !important;
        }

        .goal-completed-card {
          border-color: rgba(16, 185, 129, 0.2) !important;
          background: rgba(0, 0, 0, 0.12) !important;
        }

        .goal-overdue-card {
          border-color: rgba(239, 68, 68, 0.3) !important;
        }

        .goal-check-title {
          flex: 1;
          min-width: 0;
        }

        .goal-title {
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          font-size: 1.2rem;
          margin-left: 0.75rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .goal-description {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.45;
          margin-bottom: 1rem;
        }

        .goal-progress-container {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          background: rgba(0, 0, 0, 0.1);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1rem;
        }

        .progress-bar-details {
          font-size: 0.85rem;
        }

        .progress-metric strong {
          color: var(--text-primary);
        }

        .progress-percentage {
          font-weight: 600;
          color: var(--primary);
        }

        .goal-completed-card .progress-percentage {
          color: var(--success);
        }

        .goal-progress-bar-track {
          height: 8px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .goal-progress-bar-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.3s ease;
        }

        .progress-tweaker {
          justify-content: flex-end;
          margin-top: 0.5rem;
        }

        .progress-tweak-btn {
          width: 1.75rem;
          height: 1.75rem;
          border-radius: var(--radius-sm);
        }

        .tweaker-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin: 0 0.5rem;
        }

        .goal-card-footer {
          border-top: 1px solid var(--border-color);
          padding-top: 0.75rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .goal-footer-pill {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
        }

        .success-tag {
          color: var(--success);
          font-weight: 600;
          text-transform: uppercase;
          font-size: 0.7rem;
          letter-spacing: 0.03em;
        }

        .overdue-tag {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--danger);
          background: rgba(239, 68, 68, 0.1);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
          text-transform: uppercase;
        }
      `}</style>
    </div>
  )
}
