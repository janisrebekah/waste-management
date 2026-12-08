import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Database, AlertTriangle, Trash2, Calendar,
  Route, Map, BarChart2, FileText, Settings, LogOut,
  ChevronLeft, ChevronRight, Leaf, Menu, X,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { clsx } from 'clsx';

const NAV_ITEMS = [
  { to: '/dashboard',           icon: LayoutDashboard, label: 'Dashboard'         },
  { to: '/waste-data',          icon: Database,         label: 'Waste Data'        },
  { to: '/hotspots',            icon: AlertTriangle,    label: 'Hotspot Prediction'},
  { to: '/bin-recommendations', icon: Trash2,           label: 'Bin Recommendations'},
  { to: '/schedules',           icon: Calendar,         label: 'Collection Schedule'},
  { to: '/routes',              icon: Route,            label: 'Route Optimization'},
  { to: '/gis-map',             icon: Map,              label: 'GIS Map'           },
  { to: '/analytics',           icon: BarChart2,        label: 'Analytics'         },
  { to: '/reports',             icon: FileText,         label: 'Reports'           },
  { to: '/settings',            icon: Settings,         label: 'Settings'          },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside
      className={clsx(
        'fixed top-0 left-0 h-full z-40 flex flex-col transition-all duration-300',
        'bg-primary-900 dark:bg-slate-900 border-r border-primary-800 dark:border-slate-700 text-white',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-3 border-b border-primary-800 dark:border-slate-700 shrink-0">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary-600 shrink-0">
          <Leaf size={18} className="text-white" />
        </div>
        {!collapsed && (
          <div className="ml-2.5 overflow-hidden">
            <p className="text-xs font-bold text-white leading-tight truncate">GCC WasteOps</p>
            <p className="text-[10px] text-primary-300 truncate">Municipal Dashboard</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(c => !c)}
          className="ml-auto p-1 rounded hover:bg-primary-700 transition-colors shrink-0"
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-2.5 py-2 rounded-lg mb-0.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-700 text-white'
                  : 'text-primary-200 hover:bg-primary-800 hover:text-white'
              )
            }
          >
            <Icon size={18} className="shrink-0" />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="border-t border-primary-800 dark:border-slate-700 px-2 py-3 shrink-0">
        {!collapsed && user && (
          <div className="px-2.5 mb-2">
            <p className="text-xs font-semibold text-white truncate">{user.name}</p>
            <p className="text-[10px] text-primary-300 truncate">{user.role}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          title="Logout"
          className="flex items-center gap-3 w-full px-2.5 py-2 rounded-lg text-sm text-primary-200 hover:bg-primary-800 hover:text-white transition-colors"
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
