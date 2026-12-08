import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Bell, User, ChevronDown, Moon, Sun, X, Menu } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { priorityActions } from '../../data/mockData/dashboardData';
import { clsx } from 'clsx';

export default function Topbar({ onMobileMenu, darkMode, setDarkMode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [search, setSearch] = useState('');
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotif(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const unread = priorityActions.filter(a => a.level === 'high').length;

  return (
    <header className="h-16 flex items-center px-4 gap-3 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shrink-0">
      {/* Mobile menu toggle */}
      <button onClick={onMobileMenu} className="lg:hidden p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
        <Menu size={20} />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-xs hidden sm:flex items-center">
        <Search size={15} className="absolute left-3 text-slate-400 pointer-events-none" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search zones, areas, trucks…"
          className="input pl-9 py-1.5 text-sm"
        />
      </div>

      <div className="flex-1" />

      {/* Dark mode toggle */}
      <button
        onClick={() => setDarkMode(d => !d)}
        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
        title="Toggle dark mode"
      >
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => setShowNotif(s => !s)}
          className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
        >
          <Bell size={18} />
          {unread > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>
        {showNotif && (
          <div className="absolute right-0 top-12 w-80 card shadow-card-md z-50 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-700">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Notifications</span>
              <button onClick={() => setShowNotif(false)}><X size={14} className="text-slate-400" /></button>
            </div>
            <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
              {priorityActions.map(a => (
                <div
                  key={a.id}
                  onClick={() => { setShowNotif(false); navigate(a.link); }}
                  className="flex gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <span className={clsx('mt-0.5 w-2 h-2 rounded-full shrink-0', {
                    'bg-red-500': a.level === 'high',
                    'bg-amber-400': a.level === 'medium',
                    'bg-green-500': a.level === 'low',
                  })} />
                  <div>
                    <p className="text-xs text-slate-700 dark:text-slate-300">{a.text}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{a.module}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div className="relative" ref={profileRef}>
        <button
          onClick={() => setShowProfile(s => !s)}
          className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <div className="w-7 h-7 rounded-full bg-primary-700 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight truncate max-w-[140px]">{user?.name}</p>
            <p className="text-[10px] text-slate-400 truncate max-w-[140px]">{user?.role}</p>
          </div>
          <ChevronDown size={14} className="text-slate-400 hidden md:block" />
        </button>
        {showProfile && (
          <div className="absolute right-0 top-12 w-52 card shadow-card-md z-50 py-1">
            <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{user?.name}</p>
              <p className="text-[11px] text-slate-400">{user?.email}</p>
            </div>
            <Link to="/settings" onClick={() => setShowProfile(false)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700">
              <User size={14} /> Profile Settings
            </Link>
            <button
              onClick={() => { logout(); navigate('/login'); }}
              className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
