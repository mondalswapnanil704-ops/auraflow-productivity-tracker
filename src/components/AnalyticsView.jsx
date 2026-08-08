import React from 'react'
import { 
  BarChart2, 
  TrendingUp, 
  Flame, 
  Award, 
  CheckCircle2, 
  Calendar, 
  PieChart, 
  Zap,
  TrendingDown
} from 'lucide-react'

export default function AnalyticsView({ tasks, goals, streak, dailyReviews }) {
  
  // Get local timezone YYYY-MM-DD
  const getLocalDateString = (offsetDays = 0) => {
    const d = new Date();
    if (offsetDays !== 0) {
      d.setDate(d.getDate() + offsetDays);
    }
    const offset = d.getTimezoneOffset();
    const localDate = new Date(d.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
  }

  const todayStr = getLocalDateString(0);

  // 1. Task Completion Stats
  const todayTasks = tasks.filter(t => t.date === todayStr);
  const todayCompleted = todayTasks.filter(t => t.completed).length;
  const todayTotal = todayTasks.length;
  const todayRate = todayTotal > 0 ? Math.round((todayCompleted / todayTotal) * 100) : 0;

  // Last 7 days metrics
  const last7Days = Array.from({ length: 7 }, (_, i) => getLocalDateString(-i)).reverse();
  const last7DaysData = last7Days.map(dateStr => {
    const dayTasks = tasks.filter(t => t.date === dateStr);
    const completed = dayTasks.filter(t => t.completed).length;
    const total = dayTasks.length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    const d = new Date(dateStr + 'T00:00:00');
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
    
    return { date: dateStr, label: dayLabel, completed, total, rate };
  });

  const totalTasks7Days = last7DaysData.reduce((acc, curr) => acc + curr.total, 0);
  const completedTasks7Days = last7DaysData.reduce((acc, curr) => acc + curr.completed, 0);
  const averageRate7Days = totalTasks7Days > 0 ? Math.round((completedTasks7Days / totalTasks7Days) * 100) : 0;

  // Month metrics (last 30 days)
  const last30Days = Array.from({ length: 30 }, (_, i) => getLocalDateString(-i));
  const monthTasks = tasks.filter(t => last30Days.includes(t.date));
  const monthCompleted = monthTasks.filter(t => t.completed).length;
  const monthTotal = monthTasks.length;
  const monthRate = monthTotal > 0 ? Math.round((monthCompleted / monthTotal) * 100) : 0;

  // 2. Goal Stats
  const totalGoals = goals.length;
  const completedGoals = goals.filter(g => g.completed).length;
  const goalRate = totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0;

  // 3. Best Productivity Day Calculation
  // Group all historical tasks by weekday
  const weekdayStats = {
    0: { name: 'Sunday', completed: 0, total: 0 },
    1: { name: 'Monday', completed: 0, total: 0 },
    2: { name: 'Tuesday', completed: 0, total: 0 },
    3: { name: 'Wednesday', completed: 0, total: 0 },
    4: { name: 'Thursday', completed: 0, total: 0 },
    5: { name: 'Friday', completed: 0, total: 0 },
    6: { name: 'Saturday', completed: 0, total: 0 }
  };

  tasks.forEach(task => {
    const d = new Date(task.date + 'T00:00:00');
    const dayIndex = d.getDay();
    weekdayStats[dayIndex].total += 1;
    if (task.completed) {
      weekdayStats[dayIndex].completed += 1;
    }
  });

  let bestDayName = 'No data';
  let bestDayRate = 0;
  Object.values(weekdayStats).forEach(stat => {
    if (stat.total > 0) {
      const rate = Math.round((stat.completed / stat.total) * 100);
      if (rate > bestDayRate) {
        bestDayRate = rate;
        bestDayName = stat.name;
      }
    }
  });

  // SVG Chart Dimensions
  const chartHeight = 160;
  const chartWidth = 500;
  const padding = 25;

  return (
    <div className="analytics-view animate-fade-in">
      
      <header className="analytics-header">
        <h1>Performance Analytics</h1>
        <p className="text-secondary">Gain insights into your work habits and monitor your progression.</p>
      </header>

      {/* Grid of Key Stats */}
      <section className="stats-metric-grid">
        
        <div className="glass-card stat-metric-card">
          <div className="stat-card-top flex-between">
            <span className="stat-card-title">Task Completion Rate</span>
            <span className="stat-card-icon"><PieChart size={18} /></span>
          </div>
          <div className="stat-card-value">{averageRate7Days}%</div>
          <div className="stat-card-desc">Average over the last 7 days</div>
          <div className="mini-progress-bar">
            <div className="mini-progress-fill" style={{ width: `${averageRate7Days}%` }}></div>
          </div>
        </div>

        <div className="glass-card stat-metric-card">
          <div className="stat-card-top flex-between">
            <span className="stat-card-title">Completed Work</span>
            <span className="stat-card-icon"><CheckCircle2 size={18} className="text-success" /></span>
          </div>
          <div className="stat-card-value">{monthCompleted}</div>
          <div className="stat-card-desc">{monthTotal} total tasks logged this month</div>
          <div className="stat-badge-row flex-align-center">
            <span className="badge badge-low">{monthRate}% success rate</span>
          </div>
        </div>

        <div className="glass-card stat-metric-card">
          <div className="stat-card-top flex-between">
            <span className="stat-card-title">Current Streak</span>
            <span className="stat-card-icon"><Flame size={18} className="text-orange" /></span>
          </div>
          <div className="stat-card-value">{streak.currentStreak} Days</div>
          <div className="stat-card-desc">Personal best: {streak.longestStreak} days</div>
          <div className="stat-badge-row flex-align-center">
            <span className="streak-glowing-badge">🔥 ACTIVE</span>
          </div>
        </div>

        <div className="glass-card stat-metric-card">
          <div className="stat-card-top flex-between">
            <span className="stat-card-title">Peak Productivity Day</span>
            <span className="stat-card-icon"><Award size={18} className="text-warning" /></span>
          </div>
          <div className="stat-card-value">{bestDayName}</div>
          <div className="stat-card-desc">Average completion rate is {bestDayRate}%</div>
          <div className="stat-badge-row flex-align-center">
            <span className="badge badge-medium">⚡ Peak performance</span>
          </div>
        </div>

      </section>

      {/* Charts split layout */}
      <section className="charts-split-grid">
        
        {/* Custom SVG Bar Chart: Weekly Productivity */}
        <div className="glass-card chart-container-card">
          <div className="chart-header flex-between">
            <div>
              <h3>Weekly Productivity</h3>
              <p className="chart-subtitle">Completion rate (%) by day</p>
            </div>
            <span className="chart-legend-pill">7 Days Activity</span>
          </div>

          <div className="svg-chart-wrapper">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="svg-chart">
              {/* Grid Lines */}
              <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} stroke="rgba(255,255,255,0.05)" />
              <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} stroke="rgba(255,255,255,0.05)" />
              <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="rgba(255,255,255,0.1)" />

              {/* Draw Bars */}
              {last7DaysData.map((day, index) => {
                const numBars = last7DaysData.length;
                const barSpacing = (chartWidth - padding * 2) / numBars;
                const x = padding + index * barSpacing + barSpacing / 4;
                const barWidth = barSpacing / 2;
                
                // Height calculation (percentage rate)
                const maxBarHeight = chartHeight - padding * 2;
                const barHeight = (day.rate / 100) * maxBarHeight;
                const y = chartHeight - padding - barHeight;

                const isToday = day.date === todayStr;

                return (
                  <g key={day.date} className="chart-bar-group">
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={Math.max(barHeight, 4)} // At least a tiny sliver
                      rx="4"
                      className={`chart-bar-rect ${isToday ? 'bar-today' : ''}`}
                    />
                    
                    {/* Value label on top of bar */}
                    {day.total > 0 && (
                      <text 
                        x={x + barWidth / 2} 
                        y={y - 6} 
                        textAnchor="middle" 
                        className="chart-bar-value"
                      >
                        {day.rate}%
                      </text>
                    )}

                    {/* Day name label below bar */}
                    <text 
                      x={x + barWidth / 2} 
                      y={chartHeight - 6} 
                      textAnchor="middle" 
                      className="chart-axis-label"
                    >
                      {day.label}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Goals Progress Summary & Streaks detail */}
        <div className="glass-card streak-details-card-full flex-between">
          <div className="streak-summary-left">
            <div className="streak-icon-huge animate-float">🔥</div>
            <h2>{streak.currentStreak} Day Streak!</h2>
            <p className="streak-motivate-para">
              {streak.currentStreak >= 3 
                ? "You're on fire! Keep logging your daily tasks to maintain your unstoppable momentum!"
                : "Begin finishing tasks daily to feed the productivity flame. Let's make today count!"}
            </p>
            
            <div className="streak-stats-table">
              <div className="table-row-streak flex-between">
                <span>Longest Streak</span>
                <strong>{streak.longestStreak} Days</strong>
              </div>
              <div className="table-row-streak flex-between">
                <span>Goals Completed</span>
                <strong>{completedGoals} / {totalGoals} ({goalRate}%)</strong>
              </div>
            </div>
          </div>

          <div className="streak-badges-display">
            <div className="badge-item-display gold-badge">
              <Zap size={24} />
              <span>Streak Master</span>
            </div>
            <div className="badge-item-display violet-badge">
              <CheckCircle2 size={24} />
              <span>Goal Cruser</span>
            </div>
          </div>
        </div>

      </section>

      <style>{`
        .analytics-view {
          display: flex;
          flex-direction: column;
          gap: 2.25rem;
        }

        .analytics-header h1 {
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .stats-metric-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }

        @media (max-width: 1024px) {
          .stats-metric-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .stats-metric-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Metric card */
        .stat-metric-card {
          padding: 1.25rem !important;
          display: flex;
          flex-direction: column;
        }

        .stat-card-title {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stat-card-icon {
          color: var(--primary);
        }

        .stat-card-value {
          font-family: 'Outfit', sans-serif;
          font-size: 1.85rem;
          font-weight: 800;
          margin: 0.5rem 0 0.25rem 0;
          color: var(--text-primary);
        }

        .stat-card-desc {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
        }

        .mini-progress-bar {
          height: 4px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-full);
          overflow: hidden;
          margin-top: auto;
        }

        .mini-progress-fill {
          height: 100%;
          background: var(--primary);
          border-radius: var(--radius-full);
        }

        .text-orange {
          color: var(--streak-fire);
        }

        .streak-glowing-badge {
          background: var(--streak-glow);
          color: var(--streak-fire);
          font-size: 0.7rem;
          font-weight: 800;
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-sm);
          letter-spacing: 0.05em;
        }

        /* Charts Grid */
        .charts-split-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 1.5rem;
        }

        @media (max-width: 1024px) {
          .charts-split-grid {
            grid-template-columns: 1fr;
          }
        }

        .chart-container-card {
          padding: 1.5rem !important;
        }

        .chart-header {
          margin-bottom: 1.5rem;
        }

        .chart-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
        }

        .chart-subtitle {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .chart-legend-pill {
          font-size: 0.7rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
        }

        .svg-chart-wrapper {
          width: 100%;
        }

        .svg-chart {
          width: 100%;
          height: auto;
          overflow: visible;
        }

        .chart-bar-rect {
          fill: var(--primary);
          opacity: 0.8;
          transition: all var(--transition-fast);
        }

        .chart-bar-rect:hover {
          fill: #8b5cf6;
          opacity: 1;
          transform: translateY(-2px);
        }

        .bar-today {
          fill: var(--success);
        }

        .chart-bar-value {
          fill: var(--text-primary);
          font-size: 10px;
          font-weight: 600;
        }

        .chart-axis-label {
          fill: var(--text-secondary);
          font-size: 11px;
        }

        /* Streak details Card */
        .streak-details-card-full {
          padding: 2rem 1.5rem !important;
          flex-direction: row;
          gap: 1.5rem;
        }

        @media (max-width: 500px) {
          .streak-details-card-full {
            flex-direction: column;
            align-items: center;
          }
        }

        .streak-summary-left {
          flex: 1;
        }

        .streak-icon-huge {
          font-size: 3rem;
          margin-bottom: 0.5rem;
          line-height: 1;
          filter: drop-shadow(0 0 10px var(--streak-glow));
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .streak-summary-left h2 {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
        }

        .streak-motivate-para {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
          line-height: 1.45;
        }

        .streak-stats-table {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          border-top: 1px solid var(--border-color);
          padding-top: 0.75rem;
        }

        .table-row-streak {
          font-size: 0.85rem;
          color: var(--text-secondary);
          }

        .table-row-streak strong {
          color: var(--text-primary);
        }

        .streak-badges-display {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          justify-content: center;
        }

        @media (max-width: 500px) {
          .streak-badges-display {
            flex-direction: row;
          }
        }

        .badge-item-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          width: 90px;
          height: 90px;
          text-align: center;
        }

        .badge-item-display span {
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          margin-top: 0.5rem;
          line-height: 1.1;
        }

        .gold-badge {
          background: rgba(245, 158, 11, 0.05);
          color: var(--warning);
          border-color: rgba(245, 158, 11, 0.2);
        }

        .violet-badge {
          background: rgba(99, 102, 241, 0.05);
          color: var(--primary);
          border-color: rgba(99, 102, 241, 0.2);
        }
      `}</style>
    </div>
  )
}
