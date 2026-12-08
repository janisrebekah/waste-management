import { NavLink } from 'react-router-dom';
import { LayoutDashboard, AlertTriangle, Map, BarChart2, Settings } from 'lucide-react';
import { clsx } from 'clsx';

const ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/hotspots',  icon: AlertTriangle,   label: 'Hotspots'  },
  { to: '/gis-map',   icon: Map,             label: 'Map'       },
  { to: '/analytics', icon: BarChart2,       label: 'Analytics' },
  { to: '/settings',  icon: Settings,        label: 'Settings'  },
];

export default function MobileNav() {
  return (
    <nav className="flex items-center justify-around h-14 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 px-2">
      {ITEMS.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            clsx('flex flex-col items-center gap-0.5 p-2 rounded-lg transition-colors', {
              'text-primary-700 dark:text-primary-400': isActive,
              'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300': !isActive,
            })
          }
        >
          <Icon size={20} />
          <span className="text-[10px] font-medium">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
