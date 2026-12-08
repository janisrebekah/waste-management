import { clsx } from 'clsx';
import { titleCase } from '../../utils/formatters';

const VARIANT_MAP = {
  high:         'badge-high',
  medium:       'badge-medium',
  low:          'badge-low',
  completed:    'badge bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'in-progress':'badge bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  scheduled:    'badge bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  delayed:      'badge bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  maintenance:  'badge bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  pending:      'badge bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  accepted:     'badge bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'in-review':  'badge bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  normal:       'badge bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  'overflow-prone': 'badge bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  collected:    'badge bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  pending_col:  'badge bg-amber-100 text-amber-700',
};

export default function StatusBadge({ status, className }) {
  const cls = VARIANT_MAP[status?.toLowerCase()] || 'badge-slate';
  return (
    <span className={clsx(cls, className)}>
      {titleCase(status || '')}
    </span>
  );
}
