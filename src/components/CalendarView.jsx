import React, { useState } from 'react'
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  CheckSquare, 
  Target, 
  Calendar as CalendarIcon,
  Clock,
  HelpCircle,
  Briefcase,
  BookOpen,
  User,
  Heart,
  Activity,
  Layers,
  Edit3,
  Trash2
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

export default function CalendarView({ 
  tasks, 
  goals, 
  categories,
  selectedDate, 
  onSelectDate, 
  onToggleTask, 
  onDeleteTask, 
  onEditTask,
  onToggleGoal,
  onDeleteGoal,
  onEditGoal,
  onOpenTaskModalWithDate
}) {
  const [currentDate, setCurrentDate] = useState(new Date())

  // Get local timezone YYYY-MM-DD helper
  const getLocalDateString = (dateObj) => {
    const offset = dateObj.getTimezoneOffset();
    const localDate = new Date(dateObj.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
  }

  // Get calendar details
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const startDayOfWeek = firstDayOfMonth.getDay(); // 0 is Sunday, 6 is Saturday
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Array of days for calendar grid
  const daysArray = [];

  // Padding days from previous month
  const prevMonthDays = new Date(year, month, 0).getDate();
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const d = new Date(year, month - 1, prevMonthDays - i);
    daysArray.push({ date: d, isCurrentMonth: false });
  }

  // Days of current month
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(year, month, i);
    daysArray.push({ date: d, isCurrentMonth: true });
  }

  // Padding days from next month to complete the 42-cell grid
  const remainingCells = 42 - daysArray.length;
  for (let i = 1; i <= remainingCells; i++) {
    const d = new Date(year, month + 1, i);
    daysArray.push({ date: d, isCurrentMonth: false });
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  }

  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    onSelectDate(getLocalDateString(today));
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Date filtering logic
  const dayTasks = tasks.filter(t => t.date === selectedDate);
  const dayGoals = goals.filter(g => g.date === selectedDate || g.deadline === selectedDate);

  // Helper to count tasks on a specific date string
  const getTasksForDate = (dateStr) => {
    return tasks.filter(t => t.date === dateStr);
  };

  const getGoalsForDate = (dateStr) => {
    return goals.filter(g => g.date === dateStr || g.deadline === dateStr);
  };

  const formattedSelectedDate = new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="calendar-view animate-fade-in">
      <header className="calendar-header flex-between">
        <div>
          <h1>Interactive Planner</h1>
          <p className="text-secondary">Navigate days, schedule tasks, and track historical completion.</p>
        </div>
        <button className="btn btn-secondary" onClick={handleToday}>
          Today
        </button>
      </header>

      <div className="calendar-content-grid">
        
        {/* Left Column: Calendar Grid */}
        <div className="glass-card calendar-card">
          <div className="calendar-nav flex-between">
            <h2>{monthNames[month]} {year}</h2>
            <div className="calendar-nav-buttons">
              <button className="btn-icon-only btn-secondary" onClick={handlePrevMonth}>
                <ChevronLeft size={18} />
              </button>
              <button className="btn-icon-only btn-secondary" onClick={handleNextMonth}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="calendar-grid-header">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          <div className="calendar-grid-cells">
            {daysArray.map((dayCell, index) => {
              const cellDateStr = getLocalDateString(dayCell.date);
              const isSelected = cellDateStr === selectedDate;
              const isToday = getLocalDateString(new Date()) === cellDateStr;
              
              const cellTasks = getTasksForDate(cellDateStr);
              const cellGoals = getGoalsForDate(cellDateStr);
              
              const completedTasksCount = cellTasks.filter(t => t.completed).length;
              const hasTasks = cellTasks.length > 0;
              const allTasksDone = hasTasks && completedTasksCount === cellTasks.length;

              return (
                <button
                  key={index}
                  onClick={() => onSelectDate(cellDateStr)}
                  className={`calendar-cell ${!dayCell.isCurrentMonth ? 'other-month' : ''} ${isSelected ? 'selected-cell' : ''} ${isToday ? 'today-cell' : ''}`}
                >
                  <span className="cell-day-num">{dayCell.date.getDate()}</span>
                  
                  {/* Indicators dot */}
                  <div className="cell-indicators">
                    {hasTasks && (
                      <span className={`cell-dot ${allTasksDone ? 'dot-success' : 'dot-primary'}`}></span>
                    )}
                    {cellGoals.length > 0 && (
                      <span className="cell-dot dot-warning"></span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Column: Day details list */}
        <div className="glass-card day-details-card">
          <div className="day-details-header flex-between">
            <div>
              <span className="selected-date-label">Selected Date</span>
              <h3>{formattedSelectedDate}</h3>
            </div>
            
            <button 
              className="btn btn-primary btn-xs flex-align-center" 
              onClick={() => onOpenTaskModalWithDate(selectedDate)}
            >
              <Plus size={12} /> Add Task
            </button>
          </div>

          <div className="day-sections-scroller">
            
            {/* Today's Goals in Calendar */}
            <div className="day-details-section">
              <h4>🎯 Goals for this Day ({dayGoals.length})</h4>
              <div className="day-goals-list">
                {dayGoals.length === 0 ? (
                  <p className="no-items-cal">No goals scheduled.</p>
                ) : (
                  dayGoals.map(goal => (
                    <div key={goal.id} className="mini-goal-item flex-between">
                      <label className="checkbox-container">
                        <input 
                          type="checkbox" 
                          checked={goal.completed} 
                          onChange={() => onToggleGoal(goal.id)} 
                        />
                        <span className="checkmark"></span>
                        <span className="mini-goal-title">{goal.title}</span>
                      </label>
                      
                      <div className="mini-actions">
                        <span className={`badge badge-${goal.priority}`}>{goal.priority}</span>
                        <button className="btn-icon-only text-button" onClick={() => onEditGoal(goal)}>
                          <Edit3 size={12} />
                        </button>
                        <button className="btn-icon-only text-button text-danger" onClick={() => {
                          if (confirm("Delete goal?")) onDeleteGoal(goal.id);
                        }}>
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Today's Tasks in Calendar */}
            <div className="day-details-section">
              <h4>✅ Tasks for this Day ({dayTasks.length})</h4>
              <div className="day-tasks-list">
                {dayTasks.length === 0 ? (
                  <p className="no-items-cal">No tasks scheduled.</p>
                ) : (
                  dayTasks.map(task => {
                    const CatIcon = categoryIcons[task.category] || HelpCircle
                    
                    return (
                      <div key={task.id} className={`mini-task-item flex-between ${task.completed ? 'task-done' : ''}`}>
                        <label className="checkbox-container">
                          <input 
                            type="checkbox" 
                            checked={task.completed} 
                            onChange={() => onToggleTask(task.id)} 
                          />
                          <span className="checkmark"></span>
                          <div className="mini-task-text">
                            <span className="mini-task-name">{task.name}</span>
                            {task.dueTime && (
                              <span className="mini-task-time flex-align-center">
                                <Clock size={10} /> {task.dueTime}
                              </span>
                            )}
                          </div>
                        </label>
                        
                        <div className="mini-actions">
                          <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                          <button className="btn-icon-only text-button" onClick={() => onEditTask(task)}>
                            <Edit3 size={12} />
                          </button>
                          <button className="btn-icon-only text-button text-danger" onClick={() => {
                            if (confirm("Delete task?")) onDeleteTask(task.id);
                          }}>
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        .calendar-view {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .calendar-header h1 {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .calendar-content-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 1.5rem;
          align-items: start;
        }

        @media (max-width: 1024px) {
          .calendar-content-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Calendar Grid */
        .calendar-card {
          padding: 1.5rem !important;
        }

        .calendar-nav {
          margin-bottom: 1.5rem;
        }

        .calendar-nav h2 {
          font-size: 1.35rem;
          font-weight: 700;
        }

        .calendar-nav-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .calendar-grid-header {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          text-align: center;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .calendar-grid-cells {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 4px;
        }

        .calendar-cell {
          aspect-ratio: 1.15;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          color: var(--text-primary);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 0.5rem;
          cursor: pointer;
          transition: all var(--transition-fast);
          position: relative;
        }

        .calendar-cell:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: var(--border-color-hover);
        }

        .other-month {
          opacity: 0.3;
        }

        .selected-cell {
          background: var(--primary-glow) !important;
          border-color: var(--primary) !important;
          box-shadow: inset 0 0 8px rgba(99, 102, 241, 0.2);
        }

        .today-cell {
          border: 2px solid var(--primary) !important;
          background: rgba(99, 102, 241, 0.05);
        }

        .today-cell .cell-day-num {
          font-weight: 700;
          color: var(--primary);
        }

        .cell-day-num {
          font-size: 0.85rem;
          align-self: flex-start;
        }

        .cell-indicators {
          display: flex;
          gap: 2px;
          align-self: center;
          margin-top: auto;
        }

        .cell-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
        }

        .dot-primary { background: var(--primary); }
        .dot-success { background: var(--success); }
        .dot-warning { background: var(--warning); }

        /* Day details */
        .day-details-card {
          padding: 1.5rem !important;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          min-height: 400px;
        }

        .selected-date-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .day-details-header h3 {
          font-size: 1.25rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .day-sections-scroller {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          max-height: 380px;
          overflow-y: auto;
          padding-right: 0.5rem;
        }

        .day-details-section h4 {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.02em;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.25rem;
        }

        .day-goals-list, .day-tasks-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .no-items-cal {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-style: italic;
          padding: 0.5rem 0;
        }

        .mini-goal-item, .mini-task-item {
          background: rgba(0, 0, 0, 0.15);
          border: 1px solid var(--border-color);
          padding: 0.6rem 0.75rem;
          border-radius: var(--radius-sm);
        }

        .mini-goal-title, .mini-task-name {
          font-size: 0.875rem;
          font-weight: 500;
          margin-left: 0.5rem;
        }

        .mini-task-text {
          display: flex;
          flex-direction: column;
          margin-left: 0.5rem;
        }

        .mini-task-time {
          font-size: 0.7rem;
          color: var(--text-muted);
          margin-top: 0.1rem;
        }

        .mini-actions {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .mini-actions .badge {
          padding: 0.15rem 0.4rem;
          font-size: 0.65rem;
        }
      `}</style>
    </div>
  )
}
