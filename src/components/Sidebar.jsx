import React from 'react'
import { 
  Home, 
  Target, 
  CheckSquare, 
  Calendar, 
  BarChart2, 
  Flame, 
  FileText, 
  Settings,
  Menu,
  X
} from 'lucide-react'

export default function Sidebar({ currentView, onViewChange, streak, settings }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'streak', label: 'Streak', icon: Flame, badge: streak.currentStreak },
    { id: 'daily_review', label: 'Daily Review', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <>
      {/* Desktop Sidebar Layout */}
      <aside className="sidebar-desktop">
        <div className="sidebar-logo">
          <div className="logo-icon">✨</div>
          <div className="logo-text">
            <span>Aura</span>
            <span className="accent-text">Flow</span>
          </div>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">
            {settings.profileName ? settings.profileName.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="profile-info">
            <h4 className="profile-name">{settings.profileName || 'Productive User'}</h4>
            <div className="profile-streak flex-align-center">
              <Flame size={14} className="streak-icon-active" />
              <span>{streak.currentStreak} Day Streak</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = currentView === item.id
              return (
                <li key={item.id}>
                  <button 
                    onClick={() => onViewChange(item.id)}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    <Icon size={18} />
                    <span className="nav-label">{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="nav-badge animate-pulse">{item.badge}</span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <span className="version-tag">v1.0.0 // Premium UI</span>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav">
        <ul>
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id
            // Only show main pages on mobile bottom bar to fit nicely (or let all scroll/shrink)
            // We can show all 8 icons using a compact spacing, or prioritize dashboard, goals, tasks, analytics, review
            return (
              <li key={item.id}>
                <button 
                  onClick={() => onViewChange(item.id)}
                  className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={20} />
                  <span className="mobile-nav-label">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="mobile-nav-badge">{item.badge}</span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Extra CSS specific to Sidebar */}
      <style>{`
        /* Sidebar Desktop Styles */
        .sidebar-desktop {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 260px;
          background: rgba(17, 24, 39, 0.9);
          backdrop-filter: var(--glass-blur);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          padding: 2rem 1.5rem;
          z-index: 100;
          transition: transform var(--transition-normal);
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
          padding: 0 0.5rem;
        }

        .logo-icon {
          font-size: 1.5rem;
          background: linear-gradient(135deg, var(--primary), #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .logo-text {
          font-family: 'Outfit', sans-serif;
          font-size: 1.25rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .accent-text {
          color: var(--primary);
        }

        .sidebar-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          margin-bottom: 2rem;
        }

        .profile-avatar {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--primary), #8b5cf6);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          box-shadow: 0 4px 10px rgba(99, 102, 241, 0.3);
        }

        .profile-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 130px;
        }

        .profile-streak {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .streak-icon-active {
          color: var(--streak-fire);
          filter: drop-shadow(0 0 4px var(--streak-glow));
          animation: pulseFlame 1.5s infinite alternate;
        }

        @keyframes pulseFlame {
          0% { transform: scale(1); filter: drop-shadow(0 0 2px var(--streak-glow)); }
          100% { transform: scale(1.15); filter: drop-shadow(0 0 6px var(--streak-glow)); }
        }

        .sidebar-nav {
          flex: 1;
        }

        .sidebar-nav ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }

        .nav-link {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.875rem;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-family: inherit;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
          position: relative;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.04);
          transform: translateX(3px);
        }

        .nav-link.active {
          color: white;
          background: var(--primary);
          box-shadow: 0 4px 12px var(--primary-glow);
        }

        .nav-badge {
          position: absolute;
          right: 12px;
          background: var(--streak-fire);
          color: white;
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.15rem 0.4rem;
          border-radius: var(--radius-full);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .animate-pulse {
          animation: pulseBadge 2s infinite;
        }

        @keyframes pulseBadge {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.85; }
        }

        .sidebar-footer {
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
          text-align: center;
        }

        .version-tag {
          font-size: 0.7rem;
          font-family: monospace;
          color: var(--text-muted);
        }

        /* Mobile Bottom Nav Styles */
        .mobile-bottom-nav {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(17, 24, 39, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-top: 1px solid var(--border-color);
          padding: 0.5rem 0.25rem;
          z-index: 1000;
          box-shadow: 0 -10px 25px rgba(0,0,0,0.3);
        }

        .mobile-bottom-nav ul {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          justify-items: center;
          align-items: center;
          width: 100%;
        }

        .mobile-nav-link {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          padding: 0.4rem 0.2rem;
          cursor: pointer;
          font-family: inherit;
          width: 100%;
          position: relative;
        }

        .mobile-nav-link.active {
          color: var(--primary);
        }

        .mobile-nav-label {
          font-size: 0.6rem;
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 48px;
        }

        .mobile-nav-badge {
          position: absolute;
          top: -2px;
          right: 4px;
          background: var(--streak-fire);
          color: white;
          font-size: 0.6rem;
          font-weight: 700;
          padding: 0.05rem 0.25rem;
          border-radius: var(--radius-full);
          line-height: 1;
        }

        /* Adapt colors based on theme if set to light */
        [data-theme='light'] .sidebar-desktop {
          background: rgba(255, 255, 255, 0.85);
        }
        [data-theme='light'] .mobile-bottom-nav {
          background: rgba(255, 255, 255, 0.85);
        }
        [data-theme='light'] .sidebar-profile {
          background: rgba(0, 0, 0, 0.02);
        }
        [data-theme='light'] .nav-link:hover {
          background: rgba(0, 0, 0, 0.03);
        }
        [data-theme='light'] .nav-link.active {
          color: white;
        }

        @media (max-width: 768px) {
          .sidebar-desktop {
            transform: translateX(-100%);
            display: none;
          }
          .mobile-bottom-nav {
            display: block;
          }
        }
      `}</style>
    </>
  )
}
