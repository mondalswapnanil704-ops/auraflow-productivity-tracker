import React, { useState, useEffect } from 'react'
import { 
  FileText, 
  CheckCircle2, 
  TrendingUp, 
  Target, 
  Smile, 
  BookOpen,
  Calendar,
  AlertCircle
} from 'lucide-react'

const emojiMap = {
  1: { emoji: '😫', label: 'Struggled' },
  2: { emoji: '😐', label: 'Okay' },
  3: { emoji: '🙂', label: 'Good' },
  4: { emoji: '🚀', label: 'Highly Focused' },
  5: { emoji: '👑', label: 'Peak Performance' }
}

export default function DailyReviewView({ 
  tasks, 
  goals, 
  dailyReviews, 
  onSaveReview 
}) {
  
  // Get local timezone YYYY-MM-DD
  const getLocalDateString = () => {
    const d = new Date();
    const offset = d.getTimezoneOffset();
    const localDate = new Date(d.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
  }
  const todayStr = getLocalDateString();

  // Stats for today
  const todayTasks = tasks.filter(t => t.date === todayStr);
  const todayTasksCompleted = todayTasks.filter(t => t.completed).length;
  const todayTasksTotal = todayTasks.length;
  const taskPct = todayTasksTotal > 0 ? Math.round((todayTasksCompleted / todayTasksTotal) * 100) : 0;

  const todayGoals = goals.filter(g => g.date === todayStr);
  const todayGoalsCompleted = todayGoals.filter(g => g.completed).length;
  const todayGoalsTotal = todayGoals.length;

  // Local state for the review form
  const [rating, setRating] = useState(3)
  const [notes, setNotes] = useState('')
  const [alreadyReviewed, setAlreadyReviewed] = useState(false)

  // Find if review exists for today
  useEffect(() => {
    const existingReview = dailyReviews.find(r => r.date === todayStr);
    if (existingReview) {
      setRating(existingReview.rating);
      setNotes(existingReview.notes);
      setAlreadyReviewed(true);
    } else {
      setRating(3);
      setNotes('');
      setAlreadyReviewed(false);
    }
  }, [dailyReviews, todayStr]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveReview({
      date: todayStr,
      rating,
      notes,
      completedTasks: todayTasksCompleted,
      totalTasks: todayTasksTotal,
      completedGoals: todayGoalsCompleted,
      totalGoals: todayGoalsTotal
    });
    setAlreadyReviewed(true);
  }

  const formatDate = (dateStr) => {
    if (dateStr === todayStr) return 'Today';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }

  return (
    <div className="daily-review-view animate-fade-in">
      
      <header className="review-header">
        <h1>Daily Review & Reflections</h1>
        <p className="text-secondary">Journal your productivity, log blockers, and build self-awareness.</p>
      </header>

      <div className="review-content-split">
        
        {/* Left Pane: Today's Review Form */}
        <div className="glass-card review-form-card">
          <div className="form-header-badge flex-between">
            <h2>Today's Summary</h2>
            <span className="date-pill-review">{formatDate(todayStr)}</span>
          </div>

          {/* Today's Stats Card inside Form */}
          <div className="today-review-stats-grid">
            <div className="review-stat-item">
              <span className="stat-lbl">Tasks Done</span>
              <strong className="stat-val">{todayTasksCompleted} / {todayTasksTotal}</strong>
              <div className="review-mini-bar-track">
                <div className="review-mini-bar-fill" style={{ width: `${taskPct}%` }}></div>
              </div>
            </div>

            <div className="review-stat-item">
              <span className="stat-lbl">Goals Achieved</span>
              <strong className="stat-val">{todayGoalsCompleted} / {todayGoalsTotal}</strong>
              <div className="review-mini-bar-track">
                <div 
                  className="review-mini-bar-fill" 
                  style={{ 
                    width: `${todayGoalsTotal > 0 ? (todayGoalsCompleted / todayGoalsTotal) * 100 : 0}%`,
                    background: 'var(--warning)'
                  }}
                ></div>
              </div>
            </div>

            <div className="review-stat-item font-pct">
              <span className="stat-lbl">Efficiency</span>
              <strong className="stat-val text-primary">{taskPct}%</strong>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="reflection-form">
            
            {/* Emoji Rating Picker */}
            <div className="form-group">
              <label className="form-label">How was your focus and productivity today?</label>
              <div className="emoji-rating-picker">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    className={`emoji-btn ${rating === num ? 'selected-emoji' : ''}`}
                    title={emojiMap[num].label}
                  >
                    <span className="emoji-face">{emojiMap[num].emoji}</span>
                    <span className="emoji-lbl">{emojiMap[num].label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Reflection Text input */}
            <div className="form-group">
              <label className="form-label" htmlFor="reflection-textarea">
                Daily Reflection & Notes
              </label>
              <textarea
                id="reflection-textarea"
                className="form-input text-area-input"
                placeholder="What went well today? What challenges did you face? What did you learn?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-full">
              {alreadyReviewed ? 'Update Reflection' : 'Lock in Today\'s Review'}
            </button>

            {alreadyReviewed && (
              <p className="form-success-info flex-align-center">
                <CheckCircle2 size={12} /> Today's review has been logged. Feel free to edit.
              </p>
            )}

          </form>
        </div>

        {/* Right Pane: Historical Log List */}
        <div className="glass-card history-card">
          <h2>Reflection History</h2>
          <p className="text-muted sub-lbl-history">Previous journals and review statistics</p>

          <div className="history-reviews-stack">
            {dailyReviews.length === 0 ? (
              <div className="empty-reviews">
                <FileText size={32} />
                <p>No reflections logged yet. Complete today's review to start your history log!</p>
              </div>
            ) : (
              [...dailyReviews]
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((review) => {
                  const emojiObj = emojiMap[review.rating] || { emoji: '📝', label: 'Logged' };
                  const effPct = review.totalTasks > 0 ? Math.round((review.completedTasks / review.totalTasks) * 100) : 0;
                  
                  return (
                    <div key={review.date} className="history-item-card glass-card">
                      <div className="history-header flex-between">
                        <span className="history-date flex-align-center">
                          <Calendar size={12} />
                          {formatDate(review.date)}
                        </span>
                        
                        <div className="history-badge-row flex-align-center">
                          <span className="history-emoji-badge" title={emojiObj.label}>
                            {emojiObj.emoji} {emojiObj.label}
                          </span>
                          <span className="badge badge-low">{effPct}% Eff</span>
                        </div>
                      </div>

                      <p className="history-notes">"{review.notes}"</p>

                      <div className="history-stats flex-align-center">
                        <span>Tasks: <strong>{review.completedTasks}/{review.totalTasks}</strong></span>
                        <span className="dot-divider">•</span>
                        <span>Goals: <strong>{review.completedGoals}/{review.totalGoals}</strong></span>
                      </div>
                    </div>
                  )
                })
            )}
          </div>
        </div>

      </div>

      <style>{`
        .daily-review-view {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .review-header h1 {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .review-content-split {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 1.75rem;
          align-items: start;
        }

        @media (max-width: 1024px) {
          .review-content-split {
            grid-template-columns: 1fr;
          }
        }

        /* Review Form */
        .review-form-card {
          padding: 1.5rem !important;
        }

        .form-header-badge {
          margin-bottom: 1.25rem;
        }

        .form-header-badge h2 {
          font-size: 1.35rem;
          font-weight: 700;
        }

        .date-pill-review {
          background: var(--primary-glow);
          color: var(--primary);
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 600;
          border: 1px solid rgba(99, 102, 241, 0.1);
        }

        .today-review-stats-grid {
          display: grid;
          grid-template-columns: 1.2fr 1.2fr 0.8fr;
          gap: 1rem;
          background: rgba(0, 0, 0, 0.15);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1rem;
          margin-bottom: 1.5rem;
        }

        @media (max-width: 480px) {
          .today-review-stats-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
        }

        .review-stat-item {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .stat-lbl {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-bottom: 0.2rem;
          text-transform: uppercase;
        }

        .stat-val {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .review-mini-bar-track {
          height: 3px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-full);
          overflow: hidden;
          margin-top: 0.35rem;
        }

        .review-mini-bar-fill {
          height: 100%;
          background: var(--success);
          border-radius: var(--radius-full);
        }

        .font-pct {
          align-items: flex-end;
        }

        @media (max-width: 480px) {
          .font-pct {
            align-items: flex-start;
          }
        }

        /* Emoji rating */
        .emoji-rating-picker {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .emoji-btn {
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 0.75rem 0.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .emoji-btn:hover {
          border-color: var(--border-color-hover);
          background: rgba(255, 255, 255, 0.03);
          transform: translateY(-2px);
        }

        .selected-emoji {
          border-color: var(--primary) !important;
          background: var(--primary-glow) !important;
          box-shadow: 0 4px 10px var(--primary-glow);
        }

        .emoji-face {
          font-size: 1.5rem;
        }

        .emoji-lbl {
          font-size: 0.65rem;
          color: var(--text-secondary);
          font-weight: 500;
          text-align: center;
        }

        .selected-emoji .emoji-lbl {
          color: var(--text-primary);
          font-weight: 600;
        }

        .text-area-input {
          resize: none;
        }

        .form-success-info {
          font-size: 0.8rem;
          color: var(--success);
          justify-content: center;
          margin-top: 0.75rem;
        }

        /* History card */
        .history-card {
          padding: 1.5rem !important;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-height: 560px;
        }

        .history-card h2 {
          font-size: 1.35rem;
          font-weight: 700;
        }

        .sub-lbl-history {
          font-size: 0.85rem;
          margin-top: -0.5rem;
          margin-bottom: 0.5rem;
        }

        .history-reviews-stack {
          display: flex;
          flex-direction: column;
          gap: 0.875rem;
          overflow-y: auto;
          padding-right: 0.5rem;
        }

        .empty-reviews {
          text-align: center;
          color: var(--text-muted);
          padding: 4rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }

        .history-item-card {
          padding: 1rem 1.25rem !important;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .history-date {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .history-emoji-badge {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          font-size: 0.75rem;
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
        }

        .history-notes {
          font-size: 0.9rem;
          font-style: italic;
          color: var(--text-primary);
          line-height: 1.4;
        }

        .history-stats {
          font-size: 0.75rem;
          color: var(--text-muted);
          border-top: 1px dashed var(--border-color);
          padding-top: 0.5rem;
        }

        .dot-divider {
          margin: 0 0.5rem;
        }

        .w-full {
          width: 100%;
        }
      `}</style>
    </div>
  )
}
