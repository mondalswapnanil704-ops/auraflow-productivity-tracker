import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import TasksView from './components/TasksView'
import GoalsView from './components/GoalsView'
import CalendarView from './components/CalendarView'
import AnalyticsView from './components/AnalyticsView'
import DailyReviewView from './components/DailyReviewView'
import SettingsView from './components/SettingsView'
import TaskModal from './components/TaskModal'
import GoalModal from './components/GoalModal'
import { Bell, Flame, CheckCircle2, AlertCircle } from 'lucide-react'

// Local Date helper (YYYY-MM-DD)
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
const yesterdayStr = getLocalDateString(-1);
const dayBeforeStr = getLocalDateString(-2);
const tomorrowStr = getLocalDateString(1);

// Standard Default seed categories
const defaultCategories = ['Work', 'Study', 'Personal', 'Health', 'Exercise', 'Projects', 'Other'];

// Demo/Seed Data Configuration
const defaultTasks = [
  {
    id: 't1',
    name: 'Build AuraFlow Landing Dashboard',
    description: 'Implement layouts, SVG radial chart metrics, and responsive sidebar navigation.',
    priority: 'high',
    category: 'Work',
    date: todayStr,
    dueTime: '10:00',
    duration: '2h',
    status: 'completed',
    completed: true
  },
  {
    id: 't2',
    name: 'Draft database SQLite schemas',
    description: 'Sketch tables for users, goals, reminders, and historical reviews.',
    priority: 'medium',
    category: 'Work',
    date: todayStr,
    dueTime: '14:30',
    duration: '1h 30m',
    status: 'in_progress',
    completed: false
  },
  {
    id: 't3',
    name: 'Stretch and yoga routine',
    description: '30-minute full body flexibility and core strengthening.',
    priority: 'low',
    category: 'Health',
    date: todayStr,
    dueTime: '18:00',
    duration: '30m',
    status: 'not_started',
    completed: false
  },
  {
    id: 't4',
    name: 'Jog around green parkway',
    description: 'Maintain cardiovascular health, track speed goals.',
    priority: 'low',
    category: 'Exercise',
    date: todayStr,
    dueTime: '19:30',
    duration: '45m',
    status: 'not_started',
    completed: false
  },
  // Yesterday
  {
    id: 't5',
    name: 'Write project specifications',
    description: 'List features, API layouts, and milestones for project deliverables.',
    priority: 'high',
    category: 'Projects',
    date: yesterdayStr,
    status: 'completed',
    completed: true
  },
  {
    id: 't6',
    name: 'Buy weekly grocery supplies',
    description: 'Fresh vegetables, milk, rice, and whole grain wheat.',
    priority: 'low',
    category: 'Personal',
    date: yesterdayStr,
    status: 'completed',
    completed: true
  },
  {
    id: 't7',
    name: 'Review styling issues with layout',
    description: 'Ensure flexboxes adjust correctly for vertical viewports.',
    priority: 'medium',
    category: 'Projects',
    date: yesterdayStr,
    status: 'completed',
    completed: true
  },
  // Day before yesterday
  {
    id: 't8',
    name: 'Read 20 pages of Clean Code book',
    description: 'Chapter 3: Functions structure, naming, parameters limits.',
    priority: 'medium',
    category: 'Study',
    date: dayBeforeStr,
    status: 'completed',
    completed: true
  },
  {
    id: 't9',
    name: 'Configure build pipeline tools',
    description: 'Review Dockerfiles and GitHub actions configurations.',
    priority: 'high',
    category: 'Work',
    date: dayBeforeStr,
    status: 'completed',
    completed: true
  }
];

const defaultGoals = [
  {
    id: 'g1',
    title: 'Study advanced React states',
    description: 'Master context API, Redux patterns, and local storage state binding.',
    priority: 'medium',
    target: 4,
    progress: 4,
    date: todayStr,
    deadline: todayStr,
    completed: true
  },
  {
    id: 'g2',
    title: 'Launch production MVP tracker',
    description: 'Deploy codebase build files to staging and complete test script flows.',
    priority: 'high',
    target: 5,
    progress: 3,
    date: todayStr,
    deadline: tomorrowStr,
    completed: false
  },
  {
    id: 'g3',
    title: 'Maintain hydration balance',
    description: 'Drink 8 glasses of water daily.',
    priority: 'low',
    target: 8,
    progress: 8,
    date: yesterdayStr,
    deadline: yesterdayStr,
    completed: true
  },
  {
    id: 'g4',
    title: 'Weekly aerobic training',
    description: 'Hit workout target duration of 3 hours.',
    priority: 'high',
    target: 3,
    progress: 3,
    date: dayBeforeStr,
    deadline: dayBeforeStr,
    completed: true
  }
];

const defaultReviews = [
  {
    date: yesterdayStr,
    rating: 4,
    notes: 'Completed all target deliverables on time. Layout alignment bugs resolved.',
    completedTasks: 3,
    totalTasks: 3,
    completedGoals: 1,
    totalGoals: 1
  },
  {
    date: dayBeforeStr,
    rating: 5,
    notes: 'Peak output. Finished Clean Code chapter and configured production devops scripts.',
    completedTasks: 2,
    totalTasks: 2,
    completedGoals: 1,
    totalGoals: 1
  }
];

const defaultStreak = {
  currentStreak: 3,
  longestStreak: 12,
  lastProductiveDate: yesterdayStr
};

const defaultSettings = {
  profileName: 'Aura Architect',
  theme: 'dark',
  defaultPriority: 'medium',
  dailyGoalCount: 3,
  notifyTime: '21:00',
  notifyReview: true
};

export default function App() {
  // Load State from LocalStorage or seed defaults
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('aura_tasks');
    return saved ? JSON.parse(saved) : defaultTasks;
  })

  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('aura_goals');
    return saved ? JSON.parse(saved) : defaultGoals;
  })

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('aura_categories');
    return saved ? JSON.parse(saved) : defaultCategories;
  })

  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('aura_streak');
    return saved ? JSON.parse(saved) : defaultStreak;
  })

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('aura_settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  })

  const [dailyReviews, setDailyReviews] = useState(() => {
    const saved = localStorage.getItem('aura_reviews');
    return saved ? JSON.parse(saved) : defaultReviews;
  })

  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedDate, setSelectedDate] = useState(todayStr)
  const [toasts, setToasts] = useState([])

  // Modal Control States
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [defaultTaskDate, setDefaultTaskDate] = useState('')

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false)
  const [editingGoal, setEditingGoal] = useState(null)

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('aura_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('aura_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('aura_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('aura_streak', JSON.stringify(streak));
  }, [streak]);

  useEffect(() => {
    localStorage.setItem('aura_settings', JSON.stringify(settings));
    
    // Apply Theme Attribute to HTML Node
    document.documentElement.setAttribute('data-theme', settings.theme || 'dark');
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('aura_reviews', JSON.stringify(dailyReviews));
  }, [dailyReviews]);

  // Request browser Notification Permission on load
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Web Audio Synthesizer Beep Sound for Reminders
  const playReminderChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.setValueAtTime(880.00, ctx.currentTime + 0.12); // A5
      
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.35);
    } catch (err) {
      console.warn('Audio Context sound block by browser policy.', err);
    }
  }

  // Active Background Reminders Engine (Tick every 60s)
  useEffect(() => {
    const runReminderChecks = () => {
      const d = new Date();
      const currentH = String(d.getHours()).padStart(2, '0');
      const currentM = String(d.getMinutes()).padStart(2, '0');
      const timeStr = `${currentH}:${currentM}`;
      
      // Task reminders check for today
      const todayTasksList = tasks.filter(t => t.date === todayStr);
      todayTasksList.forEach(task => {
        if (!task.completed && task.dueTime === timeStr) {
          triggerAlert(`⏰ Task Reminder: "${task.name}" is scheduled due now.`);
        }
      });

      // End-of-day Review reminder
      if (settings.notifyReview && settings.notifyTime === timeStr) {
        // Check if already reviewed today
        const hasReviewedToday = dailyReviews.some(r => r.date === todayStr);
        if (!hasReviewedToday) {
          triggerAlert('📝 Daily Review Reminder: Time to reflect on today\'s achievements!');
        }
      }
    };

    const triggerAlert = (message) => {
      // 1. Toast Notification
      showToast('info', message);
      
      // 2. Play Chiming Sound
      playReminderChime();
      
      // 3. Trigger Browser Native Notification
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('AuraFlow Reminder', {
          body: message,
          icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🔥</text></svg>'
        });
      }
    };

    // Run check immediately and start 60s interval
    runReminderChecks();
    const interval = setInterval(runReminderChecks, 60000);
    return () => clearInterval(interval);
  }, [tasks, settings, dailyReviews]);

  // Toast Trigger Helper
  const showToast = (type, message) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  }

  // --- STREAK SYSTEM EVALUATOR ---
  const evaluateStreaks = (updatedTasks, targetCount = settings.dailyGoalCount || 3) => {
    const completedToday = updatedTasks.filter(t => t.date === todayStr && t.completed).length;
    
    let newStreak = { ...streak };

    if (completedToday >= targetCount) {
      // Today met the threshold!
      if (newStreak.lastProductiveDate === yesterdayStr) {
        newStreak.currentStreak += 1;
        newStreak.lastProductiveDate = todayStr;
        showToast('success', `🔥 Goal met! Unstoppable! Your streak is now ${newStreak.currentStreak} Days!`);
      } else if (newStreak.lastProductiveDate !== todayStr) {
        newStreak.currentStreak = 1;
        newStreak.lastProductiveDate = todayStr;
        showToast('success', `🔥 Daily goal hit! Productivity streak commenced!`);
      }
      
      if (newStreak.currentStreak > newStreak.longestStreak) {
        newStreak.longestStreak = newStreak.currentStreak;
      }
    } else {
      // Today does not yet meet threshold.
      // If user unchecked tasks, reverting today's streak increment
      if (newStreak.lastProductiveDate === todayStr) {
        // Was yesterday productive? Check review logs
        const yesterdayReview = dailyReviews.find(r => r.date === yesterdayStr);
        const wasYesterdayProductive = yesterdayReview && (yesterdayReview.completedTasks >= targetCount);
        
        if (wasYesterdayProductive || streak.currentStreak > 1) {
          newStreak.currentStreak = Math.max(0, newStreak.currentStreak - 1);
          newStreak.lastProductiveDate = yesterdayStr;
        } else {
          newStreak.currentStreak = 0;
          newStreak.lastProductiveDate = '';
        }
      }
    }
    setStreak(newStreak);
  }

  // --- TASK CRUD HANDLERS ---
  const handleSaveTask = (taskData) => {
    let updated;
    if (taskData.id) {
      // Edit
      updated = tasks.map(t => t.id === taskData.id ? { ...t, ...taskData } : t);
      showToast('success', `Task "${taskData.name}" updated successfully.`);
    } else {
      // Create
      const newTask = {
        ...taskData,
        id: 't_' + Date.now() + Math.random().toString(36).substring(2, 5)
      };
      updated = [...tasks, newTask];
      showToast('success', `Task "${taskData.name}" created.`);
    }
    setTasks(updated);
    evaluateStreaks(updated);
  }

  const handleToggleTask = (id) => {
    const updated = tasks.map(t => {
      if (t.id === id) {
        const nextCompleted = !t.completed;
        return {
          ...t,
          completed: nextCompleted,
          status: nextCompleted ? 'completed' : 'not_started'
        }
      }
      return t;
    });
    setTasks(updated);
    evaluateStreaks(updated);
  }

  const handleChangeTaskStatus = (id, newStatus) => {
    const updated = tasks.map(t => {
      if (t.id === id) {
        return {
          ...t,
          status: newStatus,
          completed: newStatus === 'completed'
        }
      }
      return t;
    });
    setTasks(updated);
    evaluateStreaks(updated);
  }

  const handleDeleteTask = (id) => {
    const taskToDelete = tasks.find(t => t.id === id);
    const updated = tasks.filter(t => t.id !== id);
    setTasks(updated);
    showToast('warning', `Deleted task: "${taskToDelete?.name || ''}"`);
    evaluateStreaks(updated);
  }

  const handleOpenEditTask = (task) => {
    setEditingTask(task);
    setDefaultTaskDate('');
    setIsTaskModalOpen(true);
  }

  const handleOpenAddTask = () => {
    setEditingTask(null);
    setDefaultTaskDate('');
    setIsTaskModalOpen(true);
  }

  const handleOpenAddTaskWithDate = (dateStr) => {
    setEditingTask(null);
    setDefaultTaskDate(dateStr);
    setIsTaskModalOpen(true);
  }

  // --- GOAL CRUD HANDLERS ---
  const handleSaveGoal = (goalData) => {
    if (goalData.id) {
      // Edit
      setGoals(prev => prev.map(g => g.id === goalData.id ? { ...g, ...goalData } : g));
      showToast('success', `Goal "${goalData.title}" edited.`);
    } else {
      // Create
      const newGoal = {
        ...goalData,
        id: 'g_' + Date.now() + Math.random().toString(36).substring(2, 5),
        date: todayStr
      };
      setGoals(prev => [...prev, newGoal]);
      showToast('success', `Goal "${goalData.title}" added to target ledger.`);
    }
  }

  const handleToggleGoal = (id) => {
    setGoals(prev => prev.map(g => {
      if (g.id === id) {
        const nextCompleted = !g.completed;
        return {
          ...g,
          completed: nextCompleted,
          progress: nextCompleted ? g.target : 0
        }
      }
      return g;
    }));
    showToast('info', 'Goal completion toggled.');
  }

  const handleUpdateGoalProgress = (id, amount) => {
    setGoals(prev => prev.map(g => {
      if (g.id === id) {
        const nextProgress = Math.max(0, Math.min(g.progress + amount, g.target));
        return {
          ...g,
          progress: nextProgress,
          completed: nextProgress === g.target
        }
      }
      return g;
    }));
  }

  const handleDeleteGoal = (id) => {
    setGoals(prev => prev.filter(g => g.id !== id));
    showToast('warning', 'Goal deleted.');
  }

  const handleOpenEditGoal = (goal) => {
    setEditingGoal(goal);
    setIsGoalModalOpen(true);
  }

  const handleOpenAddGoal = () => {
    setEditingGoal(null);
    setIsGoalModalOpen(true);
  }

  // --- REFLECTIONS/REVIEWS HANDLERS ---
  const handleSaveReview = (reviewData) => {
    // Check if exists
    const exists = dailyReviews.some(r => r.date === reviewData.date);
    if (exists) {
      setDailyReviews(prev => prev.map(r => r.date === reviewData.date ? reviewData : r));
      showToast('success', 'Today\'s reflection review updated.');
    } else {
      setDailyReviews(prev => [...prev, reviewData]);
      showToast('success', 'Congratulations! Daily reflection saved to records.');
    }
  }

  // --- GENERAL SETTINGS HANDLERS ---
  const handleUpdateSettings = (newSettings) => {
    setSettings(newSettings);
    showToast('success', 'Tracker settings updated.');
  }

  const handleAddCategory = (newCat) => {
    setCategories(prev => [...prev, newCat]);
    showToast('success', `Category "${newCat}" created.`);
  }

  const handleResetData = () => {
    setTasks(defaultTasks);
    setGoals(defaultGoals);
    setDailyReviews(defaultReviews);
    setStreak(defaultStreak);
    setSettings(defaultSettings);
    setCategories(defaultCategories);
    setSelectedDate(todayStr);
    
    // Clear localStorage values
    localStorage.removeItem('aura_tasks');
    localStorage.removeItem('aura_goals');
    localStorage.removeItem('aura_reviews');
    localStorage.removeItem('aura_streak');
    localStorage.removeItem('aura_settings');
    localStorage.removeItem('aura_categories');
    
    showToast('warning', 'All database metrics wiped. Seed defaults reloaded.');
  }

  const handleExportData = () => {
    const dataStr = JSON.stringify({
      tasks,
      goals,
      dailyReviews,
      streak,
      settings,
      categories
    }, null, 2);
    
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `auraflow-backup-${todayStr}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('success', 'Backup export file downloading...');
  }

  // --- ROUTING / VIEW RENDERING ---
  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            tasks={tasks}
            goals={goals}
            categories={categories}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleOpenEditTask}
            onToggleGoal={handleToggleGoal}
            onDeleteGoal={handleDeleteGoal}
            onEditGoal={handleOpenEditGoal}
            onOpenTaskModal={handleOpenAddTask}
            onOpenGoalModal={handleOpenAddGoal}
            settings={settings}
          />
        )
      case 'tasks':
        return (
          <TasksView
            tasks={tasks}
            categories={categories}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleOpenEditTask}
            onOpenTaskModal={handleOpenAddTask}
            onChangeTaskStatus={handleChangeTaskStatus}
          />
        )
      case 'goals':
        return (
          <GoalsView
            goals={goals}
            onToggleGoal={handleToggleGoal}
            onDeleteGoal={handleDeleteGoal}
            onEditGoal={handleOpenEditGoal}
            onUpdateGoalProgress={handleUpdateGoalProgress}
            onOpenGoalModal={handleOpenAddGoal}
          />
        )
      case 'calendar':
        return (
          <CalendarView
            tasks={tasks}
            goals={goals}
            categories={categories}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleOpenEditTask}
            onToggleGoal={handleToggleGoal}
            onDeleteGoal={handleDeleteGoal}
            onEditGoal={handleOpenEditGoal}
            onOpenTaskModalWithDate={handleOpenAddTaskWithDate}
          />
        )
      case 'analytics':
      case 'streak': // Point streak button to the unified analytics view
        return (
          <AnalyticsView
            tasks={tasks}
            goals={goals}
            streak={streak}
            dailyReviews={dailyReviews}
          />
        )
      case 'daily_review':
        return (
          <DailyReviewView
            tasks={tasks}
            goals={goals}
            dailyReviews={dailyReviews}
            onSaveReview={handleSaveReview}
          />
        )
      case 'settings':
        return (
          <SettingsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            categories={categories}
            onAddCategory={handleAddCategory}
            onResetData={handleResetData}
            onExportData={handleExportData}
          />
        )
      default:
        return <div>View not implemented.</div>
    }
  }

  return (
    <div className="app-container">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        currentView={currentView}
        onViewChange={setCurrentView}
        streak={streak}
        settings={settings}
      />

      {/* Main Workspace Frame */}
      <main className="main-content">
        {renderCurrentView()}
      </main>

      {/* Floating Toast Notification Containers */}
      <div className="toast-container">
        {toasts.map(toast => {
          let Icon = Bell;
          if (toast.type === 'success') Icon = CheckCircle2;
          if (toast.type === 'warning') Icon = AlertCircle;
          if (toast.type === 'error') Icon = AlertCircle;

          return (
            <div key={toast.id} className={`toast toast-${toast.type}`}>
              <Icon size={16} className={`toast-icon-${toast.type}`} />
              <div className="toast-message-body">{toast.message}</div>
            </div>
          )
        })}
      </div>

      {/* CRUD Task Creation Modal */}
      <TaskModal 
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleSaveTask}
        task={editingTask}
        categories={categories}
        settings={settings}
        defaultDate={defaultTaskDate}
      />

      {/* CRUD Goal Creation Modal */}
      <GoalModal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
        onSave={handleSaveGoal}
        goal={editingGoal}
      />

      <style>{`
        /* Toasts theme colors mapping overrides */
        .toast-icon-success { color: var(--success); }
        .toast-icon-warning { color: var(--warning); }
        .toast-icon-error { color: var(--danger); }
        .toast-icon-info { color: var(--primary); }
        
        .toast-message-body {
          flex: 1;
          font-weight: 500;
        }
      `}</style>

    </div>
  )
}
