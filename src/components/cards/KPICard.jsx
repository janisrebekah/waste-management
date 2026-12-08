import { clsx } from 'clsx';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function KPICard({ title, value, change, trend, icon: Icon, color = 'primary' }) {
  const colorMap = {
    primary: 'text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30',
    red:     'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20',
    amber:   'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20',
    blue:    'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20',
    green:   'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20',
    purple:  'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20',
  };
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-500' : 'text-slate-400';

  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-tight">{title}</p>
        {Icon && (
          <div className={clsx('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', colorMap[color])}>
            <Icon size={16} />
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 leading-none">{value}</p>
        {change !== undefined && change !== '0' && (
          <div className={clsx('flex items-center gap-1 mt-1.5', trendColor)}>
            <TrendIcon size={12} />
            <span className="text-xs font-medium">{change} vs last week</span>
          </div>
        )}
      </div>
    </div>
  );
}
