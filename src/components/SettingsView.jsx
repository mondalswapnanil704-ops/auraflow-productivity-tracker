import React, { useState } from 'react'
import { 
  User, 
  Settings, 
  Trash2, 
  Download, 
  RefreshCw, 
  Plus, 
  Moon, 
  Sun, 
  Sunset,
  Volume2,
  Lock,
  Eye
} from 'lucide-react'

export default function SettingsView({ 
  settings, 
  onUpdateSettings, 
  categories, 
  onAddCategory,
  onResetData,
  onExportData,
  onImportData
}) {
  const [profileName, setProfileName] = useState(settings.profileName || '')
  const [theme, setTheme] = useState(settings.theme || 'dark')
  const [defaultPriority, setDefaultPriority] = useState(settings.defaultPriority || 'medium')
  const [dailyGoalCount, setDailyGoalCount] = useState(settings.dailyGoalCount || 3)
  const [notifyTime, setNotifyTime] = useState(settings.notifyTime || '20:00')
  const [notifyReview, setNotifyReview] = useState(settings.notifyReview ?? true)
  
  const [newCategory, setNewCategory] = useState('')

  const handleSaveSettings = (e) => {
    e.preventDefault();
    onUpdateSettings({
      profileName,
      theme,
      defaultPriority,
      dailyGoalCount: parseInt(dailyGoalCount, 10),
      notifyTime,
      notifyReview
    });
  }

  const handleThemeChange = (selectedTheme) => {
    setTheme(selectedTheme);
    onUpdateSettings({
      ...settings,
      theme: selectedTheme
    });
  }

  const handleAddCat = (e) => {
    e.preventDefault();
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      onAddCategory(newCategory.trim());
      setNewCategory('');
    }
  }

  return (
    <div className="settings-view animate-fade-in">
      
      <header className="settings-header">
        <h1>Control Panel</h1>
        <p className="text-secondary">Personalize your tracker preferences, categories, and manage data.</p>
      </header>

      <div className="settings-layout-grid">
        
        {/* Left Column: Form Settings */}
        <form onSubmit={handleSaveSettings} className="settings-form-column">
          
          {/* Profile & Priorities */}
          <div className="glass-card settings-card">
            <h2 className="settings-card-title"><User size={18} /> Preferences & Targets</h2>
            
            <div className="form-group">
              <label className="form-label" htmlFor="profile-name-input">User Profile Name</label>
              <input 
                id="profile-name-input"
                type="text" 
                className="form-input"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                placeholder="Productive User"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="default-priority-select">Default Priority</label>
                <select 
                  id="default-priority-select"
                  className="form-input"
                  value={defaultPriority}
                  onChange={(e) => setDefaultPriority(e.target.value)}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="daily-target-input">Daily Completion Target</label>
                <input 
                  id="daily-target-input"
                  type="number" 
                  className="form-input"
                  min="1"
                  max="50"
                  value={dailyGoalCount}
                  onChange={(e) => setDailyGoalCount(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="notify-time-input">End-of-day Reminder</label>
                <input 
                  id="notify-time-input"
                  type="time" 
                  className="form-input"
                  value={notifyTime}
                  onChange={(e) => setNotifyTime(e.target.value)}
                />
              </div>

              <div className="form-group flex-align-center" style={{ marginTop: '1.75rem' }}>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notifyReview}
                    onChange={(e) => setNotifyReview(e.target.checked)}
                  />
                  <span className="slider"></span>
                </label>
                <span className="switch-label">Enable Reminders</span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
              Save General Preferences
            </button>
          </div>

          {/* Theme Selection */}
          <div className="glass-card settings-card">
            <h2 className="settings-card-title"><Sun size={18} /> Theme Customization</h2>
            <p className="settings-card-desc">Select a visual theme that adapts to your style.</p>
            
            <div className="theme-selector-grid">
              
              <button 
                type="button"
                onClick={() => handleThemeChange('dark')}
                className={`theme-card ${theme === 'dark' ? 'theme-active' : ''}`}
                style={{ background: '#0b0f19' }}
              >
                <Moon size={18} className="theme-card-icon" />
                <span className="theme-card-name">Aura Dark</span>
              </button>

              <button 
                type="button"
                onClick={() => handleThemeChange('light')}
                className={`theme-card ${theme === 'light' ? 'theme-active' : ''}`}
                style={{ background: '#f3f4f6', color: '#111827' }}
              >
                <Sun size={18} className="theme-card-icon" />
                <span className="theme-card-name">Aura Light</span>
              </button>

              <button 
                type="button"
                onClick={() => handleThemeChange('sunset')}
                className={`theme-card ${theme === 'sunset' ? 'theme-active' : ''}`}
                style={{ background: '#18122B', color: '#f6e8ff' }}
              >
                <Sunset size={18} className="theme-card-icon" />
                <span className="theme-card-name">Sunset Violet</span>
              </button>

            </div>
          </div>

        </form>

        {/* Right Column: Custom Categories & Backups */}
        <div className="settings-form-column">
          
          {/* Custom Category Manager */}
          <div className="glass-card settings-card">
            <h2 className="settings-card-title"><Settings size={18} /> Category Management</h2>
            <p className="settings-card-desc">Add custom categories to filter and organize your work.</p>

            <form onSubmit={handleAddCat} className="add-category-row">
              <input 
                type="text" 
                className="form-input" 
                placeholder="New category name..."
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-secondary btn-icon-only">
                <Plus size={16} />
              </button>
            </form>

            <div className="categories-badges-flow">
              {categories.map(cat => (
                <span key={cat} className="settings-cat-badge">
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Backup & Risk Management */}
          <div className="glass-card settings-card risk-card">
            <h2 className="settings-card-title"><Volume2 size={18} /> Backup & Storage Management</h2>
            <p className="settings-card-desc">Export your tasks, reviews, and goals as a JSON backup or perform a storage wipe.</p>

            <div className="backup-actions-grid">
              
              <button 
                type="button"
                onClick={onExportData}
                className="btn btn-secondary flex-align-center"
              >
                <Download size={16} /> Export Backup (JSON)
              </button>

              <button 
                type="button"
                onClick={() => {
                  if (confirm("⚠️ WARNING: This will permanently wipe all your tracker data (tasks, goals, categories, reviews) and reset back to seeded templates. This cannot be undone!\n\nAre you absolutely sure you want to reset?")) {
                    onResetData();
                  }
                }}
                className="btn btn-danger flex-align-center"
              >
                <RefreshCw size={16} /> Reset Tracker Data
              </button>

            </div>
          </div>

        </div>

      </div>

      <style>{`
        .settings-view {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .settings-header h1 {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .settings-layout-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 1.75rem;
          align-items: start;
        }

        @media (max-width: 1024px) {
          .settings-layout-grid {
            grid-template-columns: 1fr;
          }
        }

        .settings-form-column {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .settings-card {
          padding: 1.5rem !important;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .settings-card-title {
          font-size: 1.25rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-primary);
        }

        .settings-card-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-top: -0.5rem;
        }

        .switch-label {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-left: 0.5rem;
        }

        /* Theme Selector */
        .theme-selector-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.875rem;
        }

        @media (max-width: 480px) {
          .theme-selector-grid {
            grid-template-columns: 1fr;
          }
        }

        .theme-card {
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.25rem 0.5rem;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all var(--transition-fast);
          color: #f3f4f6;
        }

        .theme-card:hover {
          transform: translateY(-2px);
          border-color: var(--border-color-hover);
        }

        .theme-active {
          border-color: var(--primary) !important;
          box-shadow: 0 0 12px var(--primary-glow);
          outline: 2px solid var(--primary);
        }

        .theme-card-icon {
          opacity: 0.7;
        }

        .theme-card-name {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        /* Category management */
        .add-category-row {
          display: flex;
          gap: 0.5rem;
        }

        .categories-badges-flow {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .settings-cat-badge {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          padding: 0.3rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        /* Risk & Data card */
        .risk-card {
          border-color: rgba(239, 68, 68, 0.15) !important;
        }

        .backup-actions-grid {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
      `}</style>
    </div>
  )
}
