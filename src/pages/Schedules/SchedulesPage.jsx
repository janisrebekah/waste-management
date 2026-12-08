import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Clock } from 'lucide-react';
import { getSchedule } from '../../services/api';
import PageHeader from '../../components/ui/PageHeader';
import { CardSkeleton } from '../../components/ui/States';
import StatusBadge from '../../components/ui/StatusBadge';
import DetailsDrawer from '../../components/modals/DetailsDrawer';
import { clsx } from 'clsx';
import { formatTime } from '../../utils/formatters';
import { adaptiveRecommendations } from '../../data/mockData/scheduleData';

const STATUS_COLOR = {
  completed:   'bg-green-100 border-green-300 text-green-800',
  'in-progress':'bg-blue-100 border-blue-300 text-blue-800',
  scheduled:   'bg-slate-100 border-slate-300 text-slate-700',
  delayed:     'bg-red-100 border-red-300 text-red-700',
};

const PRIORITY_DOT = { high: 'bg-red-500', medium: 'bg-amber-400', low: 'bg-green-500' };

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function SchedulesPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('week'); // day | week
  const [selected, setSelected] = useState(null);
  const [zoneFilter, setZoneFilter] = useState('all');
  const [truckFilter, setTruckFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAdaptive, setShowAdaptive] = useState(false);
  const [weekOffset, setWeekOffset] = useState(0);

  useEffect(() => {
    getSchedule().then(d => { setData(d); setLoading(false); });
  }, []);

  const BASE_DATE = new Date('2026-08-24');
  const weekStart = new Date(BASE_DATE);
  weekStart.setDate(weekStart.getDate() + weekOffset * 7);

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    return d;
  });

  const zones  = data ? [...new Set(data.events.map(e => e.zone))].sort()    : [];
  const trucks = data ? [...new Set(data.events.map(e => e.truckId))].sort() : [];

  const filtered = data?.events.filter(e => {
    if (zoneFilter !== 'all'     && e.zone     !== zoneFilter)     return false;
    if (truckFilter !== 'all'    && e.truckId  !== truckFilter)    return false;
    if (priorityFilter !== 'all' && e.priority !== priorityFilter) return false;
    if (statusFilter !== 'all'   && e.status   !== statusFilter)   return false;
    return true;
  }) || [];

  const getEventsForDay = (day) => {
    return filtered.filter(e => {
      const ed = new Date(e.start);
      return ed.toDateString() === day.toDateString();
    });
  };

  const todayEvents = getEventsForDay(weekDays[1] || new Date()); // Monday

  return (
    <div className="space-y-5">
      <PageHeader title="Adaptive Collection Schedule" subtitle="Dynamic scheduling based on waste generation predictions">
        <button
          onClick={() => setShowAdaptive(true)}
          className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1.5"
        >
          <Sparkles size={13} /> Generate Adaptive Schedule
        </button>
      </PageHeader>

      {/* Stats */}
      {loading ? <CardSkeleton count={4} /> : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Today's Collections", count: todayEvents.length, color: 'border-blue-400' },
            { label: 'High Priority',       count: filtered.filter(e => e.priority === 'high').length, color: 'border-red-500' },
            { label: 'Completed',           count: filtered.filter(e => e.status === 'completed').length, color: 'border-green-500' },
            { label: 'Delayed',             count: filtered.filter(e => e.status === 'delayed').length, color: 'border-amber-400' },
          ].map(s => (
            <div key={s.label} className={`card p-4 border-l-4 ${s.color}`}>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.count}</p>
              <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-1 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
          {['day', 'week'].map(v => (
            <button key={v} onClick={() => setView(v)}
              className={clsx('px-4 py-1.5 text-sm font-medium transition-colors capitalize', {
                'bg-primary-800 text-white': view === v,
                'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700': view !== v,
              })}>
              {v}
            </button>
          ))}
        </div>

        <select value={zoneFilter} onChange={e => setZoneFilter(e.target.value)} className="select text-sm">
          <option value="all">All Zones</option>
          {zones.map(z => <option key={z} value={z}>{z}</option>)}
        </select>
        <select value={truckFilter} onChange={e => setTruckFilter(e.target.value)} className="select text-sm">
          <option value="all">All Trucks</option>
          {trucks.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} className="select text-sm">
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="select text-sm">
          <option value="all">All Statuses</option>
          <option value="scheduled">Scheduled</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="delayed">Delayed</option>
        </select>
      </div>

      {/* Calendar */}
      {view === 'week' ? (
        <div className="card p-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Week of {weekDays[0].toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} –{' '}
              {weekDays[6].toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
            </p>
            <div className="flex gap-1">
              <button onClick={() => setWeekOffset(o => o - 1)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => setWeekOffset(0)} className="px-3 py-1 text-xs rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400">Today</button>
              <button onClick={() => setWeekOffset(o => o + 1)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 overflow-x-auto min-w-0">
            {weekDays.map((day, i) => {
              const events = getEventsForDay(day);
              const isToday = day.toDateString() === BASE_DATE.toDateString();
              return (
                <div key={i} className="min-w-[120px]">
                  <div className={clsx('text-center py-2 rounded-t-lg text-xs font-medium', {
                    'bg-primary-800 text-white': isToday,
                    'bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300': !isToday,
                  })}>
                    <div>{DAYS[day.getDay()]}</div>
                    <div className="font-bold">{day.getDate()}</div>
                  </div>
                  <div className="border border-t-0 border-slate-200 dark:border-slate-700 rounded-b-lg min-h-[120px] p-1 space-y-1 bg-white dark:bg-slate-800">
                    {events.slice(0, 4).map(e => (
                      <button
                        key={e.id}
                        onClick={() => setSelected(e)}
                        className={clsx(
                          'w-full text-left px-1.5 py-1 rounded text-[10px] border leading-tight transition-opacity hover:opacity-80',
                          STATUS_COLOR[e.status]
                        )}
                      >
                        <div className="font-semibold truncate">{e.area}</div>
                        <div className="opacity-70">{formatTime(e.start)}</div>
                      </button>
                    ))}
                    {events.length > 4 && (
                      <p className="text-[9px] text-slate-400 text-center">+{events.length - 4} more</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Day view */
        <div className="card p-4">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Today — Monday, 24 Aug 2026</p>
          <div className="space-y-2">
            {filtered.filter(e => new Date(e.start).toDateString() === BASE_DATE.toDateString())
              .sort((a, b) => new Date(a.start) - new Date(b.start))
              .map(e => (
                <div key={e.id} onClick={() => setSelected(e)}
                  className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-primary-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                  <div className="text-center min-w-[52px]">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{formatTime(e.start)}</p>
                    <p className="text-[10px] text-slate-400">{formatTime(e.end)}</p>
                  </div>
                  <div className={clsx('w-1 self-stretch rounded-full shrink-0', PRIORITY_DOT[e.priority])} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{e.area}</p>
                    <p className="text-xs text-slate-500">{e.zone} · {e.truckId} · {e.driver}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <StatusBadge status={e.status} />
                      <span className="text-[10px] text-slate-400">Waste level: {e.wasteLevel}%</span>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      )}

      {/* Detail Drawer */}
      <DetailsDrawer open={!!selected} onClose={() => setSelected(null)} title="Collection Details">
        {selected && (
          <div className="space-y-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <p className="font-semibold text-slate-900 dark:text-slate-100">{selected.area}</p>
              <p className="text-xs text-slate-500">{selected.zone}</p>
            </div>
            {[
              ['Event ID',     selected.id],
              ['Start Time',   formatTime(selected.start)],
              ['End Time',     formatTime(selected.end)],
              ['Truck',        selected.truckId],
              ['Driver',       selected.driver],
              ['Priority',     selected.priority],
              ['Status',       selected.status],
              ['Waste Level',  `${selected.wasteLevel}%`],
              ['Frequency',    selected.frequency],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-2 border-b border-slate-100 dark:border-slate-700 last:border-0">
                <span className="text-xs text-slate-500">{label}</span>
                <span className="text-xs font-medium text-slate-800 dark:text-slate-200">{value}</span>
              </div>
            ))}
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>Waste Level</span>
                <span>{selected.wasteLevel}%</span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className={clsx('h-full rounded-full', {
                  'bg-red-500': selected.wasteLevel > 80,
                  'bg-amber-400': selected.wasteLevel > 50,
                  'bg-green-500': selected.wasteLevel <= 50,
                })} style={{ width: `${selected.wasteLevel}%` }} />
              </div>
            </div>
          </div>
        )}
      </DetailsDrawer>

      {/* Adaptive Recommendations Modal */}
      {showAdaptive && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="card max-w-lg w-full p-5">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-primary-600" />
              <p className="font-semibold text-slate-900 dark:text-slate-100">Adaptive Schedule Recommendations</p>
            </div>
            <p className="text-xs text-slate-500 mb-4">Generated based on Random Forest Regressor predictions for waste volumes:</p>
            <div className="space-y-3">
              {adaptiveRecommendations.map((r, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                  <span className="text-xs font-bold text-primary-700 dark:text-primary-400 w-4 shrink-0">{i + 1}</span>
                  <div>
                    <p className="text-xs font-medium text-primary-800 dark:text-primary-300">{r.zone} — {r.area}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{r.recommendation}</p>
                  </div>
                  <StatusBadge status={r.priority} className="shrink-0" />
                </div>
              ))}
            </div>
            <button onClick={() => setShowAdaptive(false)} className="btn-primary w-full justify-center mt-4">
              Apply Recommendations
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
