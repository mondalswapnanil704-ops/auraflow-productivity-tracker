import React from 'react'
import { 
  CheckSquare, 
  Target, 
  Plus, 
  Trash2, 
  Edit3, 
  Calendar as CalendarIcon, 
  Clock, 
  AlertCircle,
  Play,
  CheckCircle2,
  HelpCircle,
  Briefcase,
  BookOpen,
  User,
  Heart,
  Activity,
  Layers
} from 'lucide-react'

// Category icon map
const categoryIcons = {
  Work: Briefcase,
  Study: BookOpen,
  Personal: User,
  Health: Heart,
  Exercise: Activity,
  Projects: Layers,
  Other: HelpCircle
}

export default function Dashboard({ 
  tasks, 
  goals, 
  categories,
  onToggleTask, 
  onDeleteTask, 
  onEditTask, 
  onToggleGoal, 
  onDeleteGoal, 
  onEditGoal,
  onOpenTaskModal,
  onOpenGoalModal,
  settings 
}) {
  
  // Get local timezone YYYY-MM-DD
  const getLocalDateString = () => {
    const d = new Date();
    const offset = d.getTimezoneOffset();
    const localDate = new Date(d.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
  }

  const todayStr = getLocalDateString();

  // Filter tasks & goals for today
  const todayTasks = tasks.filter(t => t.date === todayStr);
  const todayGoals = goals.filter(g => g.date === todayStr);

  // Statistics
  const totalTasks = todayTasks.length;
  const completedTasks = todayTasks.filter(t => t.completed || t.status === 'completed').length;
  const taskPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Formatting date
  const dateOptions = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
  const formattedDate = new Date().toLocaleDateString('en-US', dateOptions);

  // Dynamic greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning ☀️';
    if (hour < 17) return 'Good Afternoon 🌤️';
    return 'Good Evening 🌙';
  }

  // Dynamic quote selection based on completion
  const getQuote = () => {
    if (totalTasks === 0) return 'Ready to kickstart your day? Add a task to begin!';
    if (taskPercent === 100) return 'Spectacular job! All tasks completed today! 🎉';
    if (taskPercent >= 70) return 'You are on fire! Just a little more to cross the finish line.';
    if (taskPercent >= 40) return 'Steady progress. Keep momentum and stay focused!';
    return 'Focus on progress, not perfection. You can do this!';
  }

  // Radius of progress circle
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (taskPercent / 100) * circumference;

  return (
    <div className="dashboard-view animate-fade-in">
      
      {/* Header Greeting Section */}
      <header className="dashboard-header flex-between">
        <div>
          <span className="date-badge flex-align-center">
            <CalendarIcon size={14} />
            {formattedDate}
          </span>
          <h1 className="greeting-text">{getGreeting()}, {settings.profileName || 'Productive User'}</h1>
          <p className="motivational-quote">"{getQuote()}"</p>
        </div>
        
        <div className="quick-actions">
          <button className="btn btn-secondary" onClick={() => onOpenGoalModal()}>
            <Plus size={16} /> Add Goal
          </button>
          <button className="btn btn-primary" onClick={() => onOpenTaskModal()}>
            <Plus size={16} /> Add Task
          </button>
        </div>
      </header>

      {/* Progress Dashboard Cards Grid */}
      <section className="dashboard-stats-grid">
        {/* Progress Radial Tracker */}
        <div className="glass-card progress-card flex-align-center">
          <div className="radial-progress-wrapper">
            <svg className="progress-ring" width="150" height="150">
              <circle
                className="progress-ring-bg"
                strokeWidth="10"
                fill="transparent"
                r={radius}
                cx="75"
                cy="75"
              />
              <circle
                className="progress-ring-circle"
                strokeWidth="10"
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                r={radius}
                cx="75"
                cy="75"
              />
            </svg>
            <div className="radial-percentage">
              <span className="percent-number">{taskPercent}%</span>
              <span className="percent-label">Done</span>
            </div>
          </div>
          
          <div className="progress-details">
            <h3>Today's Progress</h3>
            <p className="task-counter-text">
              <strong>{completedTasks}</strong> of <strong>{totalTasks}</strong> tasks completed
            </p>
            <div className="linear-bars">
              <div className="linear-bar-label flex-between">
                <span>Task load</span>
                <span>{taskPercent}%</span>
              </div>
              <div className="linear-bar-track">
                <div className="linear-bar-fill" style={{ width: `${taskPercent}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Streak / Quick Stats */}
        <div className="glass-card streak-card-dash flex-between">
          <div>
            <h3>Productivity Streak</h3>
            <div className="streak-stats-row flex-align-center">
              <span className="streak-fire-value">🔥 {settings.dailyGoalCount ? `${completedTasks}/${settings.dailyGoalCount}` : completedTasks}</span>
              <span className="streak-label">Daily Goal Target</span>
            </div>
            <p className="streak-footer-text">
              Target: Complete {settings.dailyGoalCount || 3} tasks today to maintain your streak.
            </p>
          </div>
          <div className="streak-flame-animation">
            <div className="flame-ring"></div>
            <div className="flame-center">🔥</div>
          </div>
        </div>
      </section>

      {/* Main Content Layout - Goals and Tasks */}
      <section className="dashboard-content-split">
        
        {/* Goals Section */}
        <div className="dashboard-goals-panel">
          <div className="section-title flex-between">
            <h2>Today's Goals</h2>
            <button className="btn btn-secondary btn-icon-only" onClick={() => onOpenGoalModal()}>
              <Plus size={16} />
            </button>
          </div>

          <div className="goals-stack">
            {todayGoals.length === 0 ? (
              <div className="empty-goals glass-card">
                <Target size={24} />
                <p>No goals set for today</p>
                <button className="btn btn-secondary btn-xs" onClick={() => onOpenGoalModal()}>Set a goal</button>
              </div>
            ) : (
              todayGoals.map(goal => {
                const goalPercent = goal.target > 0 ? Math.min(Math.round((goal.progress / goal.target) * 100), 100) : (goal.completed ? 100 : 0);
                
                return (
                  <div key={goal.id} className={`goal-item-card glass-card ${goal.completed ? 'completed-glow' : ''}`}>
                    <div className="goal-header flex-between">
                      <label className="checkbox-container">
                        <input 
                          type="checkbox" 
                          checked={goal.completed} 
                          onChange={() => onToggleGoal(goal.id)} 
                        />
                        <span className="checkmark"></span>
                        <span className="goal-title-text">{goal.title}</span>
                      </label>

                      <div className="goal-actions flex-align-center">
                        <span className={`badge badge-${goal.priority}`}>
                          {goal.priority}
                        </span>
                        <button className="btn-icon-only text-button" onClick={() => onEditGoal(goal)}>
                          <Edit3 size={14} />
                        </button>
                        <button className="btn-icon-only text-button text-danger" onClick={() => {
                          if(confirm("Delete this goal?")) onDeleteGoal(goal.id);
                        }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <p className="goal-desc">{goal.description}</p>

                    <div className="goal-progress-section">
                      <div className="flex-between font-sm">
                        <span className="text-secondary">Progress: {goal.progress} / {goal.target}</span>
                        <span className="goal-pct">{goalPercent}%</span>
                      </div>
                      <div className="goal-progress-bar-track">
                        <div 
                          className="goal-progress-bar-fill" 
                          style={{ 
                            width: `${goalPercent}%`,
                            background: goal.completed ? 'var(--success)' : 'var(--primary)'
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Tasks Section */}
        <div className="dashboard-tasks-panel">
          <div className="section-title flex-between">
            <h2>Today's Tasks</h2>
            <button className="btn btn-secondary btn-icon-only" onClick={() => onOpenTaskModal()}>
              <Plus size={16} />
            </button>
          </div>

          <div className="tasks-stack">
            {todayTasks.length === 0 ? (
              <div className="empty-tasks glass-card">
                <CheckSquare size={32} />
                <h3>No tasks scheduled for today</h3>
                <p>Enjoy your free time, or load some tasks into your planner.</p>
                <button className="btn btn-primary" onClick={() => onOpenTaskModal()}>
                  <Plus size={16} /> Add a Task
                </button>
              </div>
            ) : (
              todayTasks.map(task => {
                const CatIcon = categoryIcons[task.category] || HelpCircle
                
                return (
                  <div key={task.id} className={`task-item-card glass-card ${task.completed ? 'task-done' : ''}`}>
                    <div className="task-row flex-between">
                      
                      <div className="task-checkbox-area">
                        <label className="checkbox-container">
                          <input 
                            type="checkbox" 
                            checked={task.completed} 
                            onChange={() => onToggleTask(task.id)} 
                          />
                          <span className="checkmark"></span>
                          <div className="task-title-group">
                            <span className="task-title">{task.name}</span>
                            {task.description && <span className="task-subtext">{task.description}</span>}
                          </div>
                        </label>
                      </div>

                      <div className="task-meta-area flex-align-center">
                        {task.dueTime && (
                          <span className="task-meta-pill flex-align-center">
                            <Clock size={12} />
                            {task.dueTime}
                          </span>
                        )}
                        {task.duration && (
                          <span className="task-meta-pill">
                            ⏳ {task.duration}
                          </span>
                        )}
                        <span className="task-meta-pill flex-align-center category-pill">
                          <CatIcon size={12} />
                          {task.category}
                        </span>
                        <span className={`badge badge-${task.priority}`}>
                          {task.priority}
                        </span>
                        
                        <div className="task-row-actions">
                          <button className="btn-icon-only text-button" onClick={() => onEditTask(task)}>
                            <Edit3 size={14} />
                          </button>
                          <button className="btn-icon-only text-button text-danger" onClick={() => {
                            if(confirm("Delete this task?")) onDeleteTask(task.id);
                          }}>
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

      </section>

      {/* Styled JSX for Dashboard */}
      <style>{`
        .dashboard-view {
          display: flex;
          flex-direction: column;
          gap: 2.25rem;
        }

        .dashboard-header {
          gap: 1.5rem;
        }

        .date-badge {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
          width: fit-content;
        }

        .greeting-text {
          font-size: 2.25rem;
          font-weight: 800;
          background: linear-gradient(135deg, var(--text-primary), var(--text-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.25rem;
        }

        .motivational-quote {
          color: var(--text-secondary);
          font-style: italic;
          font-size: 0.95rem;
        }

        .quick-actions {
          display: flex;
          gap: 0.75rem;
        }

        .dashboard-stats-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
        }

        @media (max-width: 900px) {
          .dashboard-stats-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Stats Radial Progress card */
        .progress-card {
          display: flex;
          align-items: center;
          gap: 2.5rem;
        }

        .radial-progress-wrapper {
          position: relative;
          width: 150px;
          height: 150px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .radial-percentage {
          position: absolute;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .percent-number {
          font-size: 1.75rem;
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.1;
        }

        .percent-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .progress-details {
          flex: 1;
        }

        .progress-details h3 {
          font-size: 1.2rem;
          margin-bottom: 0.35rem;
        }

        .task-counter-text {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
        }

        .linear-bars {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .linear-bar-label {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .linear-bar-track {
          height: 8px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .linear-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--success));
          border-radius: var(--radius-full);
          transition: width 0.4s ease;
        }

        /* Streak card style */
        .streak-card-dash {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: linear-gradient(135deg, rgba(23,30,46,0.7) 0%, rgba(249, 115, 22, 0.05) 100%);
        }

        .streak-card-dash h3 {
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
        }

        .streak-stats-row {
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .streak-fire-value {
          font-family: 'Outfit', sans-serif;
          font-size: 2.25rem;
          font-weight: 800;
          color: var(--streak-fire);
          text-shadow: 0 0 15px var(--streak-glow);
        }

        .streak-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.2;
        }

        .streak-footer-text {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .streak-flame-animation {
          position: relative;
          width: 70px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .flame-center {
          font-size: 2.5rem;
          z-index: 2;
          animation: float 2s ease-in-out infinite;
        }

        .flame-ring {
          position: absolute;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--streak-glow);
          filter: blur(8px);
          animation: pulseRing 1.5s ease-in-out infinite alternate;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        @keyframes pulseRing {
          0% { transform: scale(0.9); opacity: 0.5; }
          100% { transform: scale(1.3); opacity: 0.8; }
        }

        /* Split layouts */
        .dashboard-content-split {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 1.75rem;
          align-items: start;
        }

        @media (max-width: 1024px) {
          .dashboard-content-split {
            grid-template-columns: 1fr;
          }
        }

        .section-title {
          margin-bottom: 1.25rem;
        }

        .section-title h2 {
          font-size: 1.35rem;
          font-weight: 700;
        }

        /* Goal item styles */
        .goals-stack, .tasks-stack {
          display: flex;
          flex-direction: column;
          gap: 0.875rem;
        }

        .empty-goals {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2.5rem 1.5rem;
          color: var(--text-muted);
          text-align: center;
          gap: 0.5rem;
        }

        .goal-item-card {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .goal-title-text {
          font-family: 'Outfit', sans-serif;
          font-weight: 600;
          font-size: 1.05rem;
          transition: color var(--transition-fast);
        }

        .goal-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .goal-progress-section {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .goal-progress-bar-track {
          height: 6px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .goal-progress-bar-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.3s ease;
        }

        .completed-glow {
          border-color: rgba(16, 185, 129, 0.3) !important;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.05) !important;
        }

        /* Task item styles */
        .empty-tasks {
          padding: 4rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          color: var(--text-secondary);
        }

        .empty-tasks h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
        }

        .task-item-card {
          padding: 1.1rem 1.25rem;
        }

        .task-row {
          width: 100%;
          gap: 1.5rem;
        }

        .task-checkbox-area {
          flex: 1;
          min-width: 0;
        }

        .task-title-group {
          margin-left: 0.75rem;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .task-title {
          font-family: 'Outfit', sans-serif;
          font-weight: 500;
          font-size: 1.05rem;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .task-subtext {
          font-size: 0.8rem;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .task-meta-area {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .task-meta-pill {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .category-pill {
          background: rgba(99, 102, 241, 0.05);
          color: var(--primary);
          border-color: rgba(99, 102, 241, 0.1);
        }

        .task-row-actions {
          display: flex;
          opacity: 0.3;
          transition: opacity var(--transition-fast);
        }

        .task-item-card:hover .task-row-actions {
          opacity: 1;
        }

        .task-done {
          background: rgba(0, 0, 0, 0.1);
          border-color: rgba(255, 255, 255, 0.03);
        }

        .text-button {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: color var(--transition-fast);
        }

        .text-button:hover {
          color: var(--text-primary);
        }

        .text-button.text-danger:hover {
          color: var(--danger);
        }

        .font-sm {
          font-size: 0.8rem;
        }

        .btn-xs {
          padding: 0.25rem 0.5rem;
          font-size: 0.75rem;
          border-radius: var(--radius-sm);
        }

        @media (max-width: 640px) {
          .task-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }
          .task-meta-area {
            width: 100%;
            justify-content: flex-start;
          }
          .task-row-actions {
            opacity: 1;
            margin-left: auto;
          }
        }
      `}</style>
    </div>
  )
}
