import { useState, useEffect, Suspense, lazy } from 'react';
import { CheckCircle2, RotateCcw, Eye, Trash2 } from 'lucide-react';
import { getBins } from '../../services/api';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/tables/DataTable';
import DetailsDrawer from '../../components/modals/DetailsDrawer';
import StatusBadge from '../../components/ui/StatusBadge';
import { CardSkeleton, LoadingState } from '../../components/ui/States';
import { clsx } from 'clsx';

const WasteMap = lazy(() => import('../../components/maps/WasteMap'));

const TYPE_ICON = {
  'Install New Bin':       '🟦',
  'Relocate Existing Bin':'🔄',
  'Increase Bin Capacity': '📦',
  'Deploy Temporary Bin':  '⏱️',
};

export default function BinRecommendationsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [statuses, setStatuses] = useState({});
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    getBins().then(d => { setData(d); setLoading(false); });
  }, []);

  const accept = (id) => setStatuses(s => ({ ...s, [id]: 'accepted' }));
  const review = (id) => setStatuses(s => ({ ...s, [id]: 'in-review' }));

  const filtered = data?.recommendations.filter(r =>
    priorityFilter === 'all' || r.priority === priorityFilter
  ) || [];

  const getStatus = (r) => statuses[r.id] || r.status;

  const COLUMNS = [
    { key: 'area',               header: 'Area',            sortable: true },
    { key: 'zone',               header: 'Zone',            sortable: true },
    { key: 'recommendationType', header: 'Recommendation',
      render: v => <span className="flex items-center gap-1 text-xs">{TYPE_ICON[v]} {v}</span>
    },
    { key: 'priority', header: 'Priority',
      render: v => <StatusBadge status={v} />
    },
    { key: 'reason', header: 'Reason',
      render: v => <span className="text-xs text-slate-500 max-w-xs truncate block" title={v}>{v}</span>
    },
    { key: 'expectedImprovement', header: 'Expected Improvement',
      render: v => <span className="text-xs text-slate-500 max-w-xs truncate block" title={v}>{v}</span>
    },
    { key: 'id', header: 'Status',
      render: (_, row) => <StatusBadge status={getStatus(row)} />
    },
    { key: 'id', header: 'Actions',
      render: (_, row) => (
        <div className="flex items-center gap-1">
          <button onClick={e => { e.stopPropagation(); setSelected(row); }}
            className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400">
            <Eye size={14} />
          </button>
          {getStatus(row) === 'pending' && (
            <>
              <button onClick={e => { e.stopPropagation(); accept(row.id); }}
                className="px-2 py-1 text-[11px] bg-green-100 text-green-700 rounded hover:bg-green-200 font-medium">
                Accept
              </button>
              <button onClick={e => { e.stopPropagation(); review(row.id); }}
                className="px-2 py-1 text-[11px] bg-amber-100 text-amber-700 rounded hover:bg-amber-200 font-medium">
                Review
              </button>
            </>
          )}
        </div>
      )
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader title="Smart Bin Placement Recommendations" subtitle="K-Means cluster analysis for optimal bin placement">
        <button onClick={() => setShowMap(m => !m)} className="btn-secondary text-xs px-3 py-1.5">
          {showMap ? 'Hide Map' : 'View on Map'}
        </button>
      </PageHeader>

      {/* Summary */}
      {loading ? <CardSkeleton count={4} /> : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'High Priority',    count: data.summary.high,     color: 'border-red-500'   },
            { label: 'Medium Priority',  count: data.summary.medium,   color: 'border-amber-400' },
            { label: 'Low Priority',     count: data.summary.low,      color: 'border-green-500' },
            { label: 'Overflow-Prone',   count: data.summary.overflow, color: 'border-orange-400'},
          ].map(s => (
            <div key={s.label} className={`card p-4 border-l-4 ${s.color}`}>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.count}</p>
              <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Map */}
      {showMap && !loading && (
        <div className="card overflow-hidden" style={{ height: 380 }}>
          <Suspense fallback={<div className="h-full flex items-center justify-center text-slate-400">Loading map…</div>}>
            <WasteMap
              height="100%"
              zoom={11}
              bins={data.bins}
              recommendations={data.recommendations}
              onRecommendationClick={setSelected}
            />
          </Suspense>
          {/* Map legend */}
          <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-slate-800/90 p-2 rounded-lg shadow text-xs space-y-1">
            {[
              { color: '#3b82f6', label: 'Existing Bin' },
              { color: '#8b5cf6', label: 'Recommended Location' },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full border-2 border-white shadow" style={{ background: l.color }} />
                <span className="text-slate-600">{l.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter + Cards */}
      <div className="card p-4">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Recommendations</p>
          <div className="flex items-center gap-2 ml-auto">
            <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} className="select text-sm">
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Recommendation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 mb-6">
          {filtered.map(r => (
            <div
              key={r.id}
              onClick={() => setSelected(r)}
              className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 cursor-pointer hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-card-md transition-all"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-snug">{r.area}</p>
                <StatusBadge status={r.priority} />
              </div>
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-sm">{TYPE_ICON[r.recommendationType]}</span>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{r.recommendationType}</span>
              </div>
              <p className="text-xs text-slate-500 leading-snug line-clamp-2">{r.reason}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                <StatusBadge status={getStatus(r)} />
                <div className="flex gap-1">
                  {getStatus(r) === 'pending' && (
                    <>
                      <button onClick={e => { e.stopPropagation(); accept(r.id); }}
                        className="px-2 py-0.5 text-[11px] bg-green-100 text-green-700 rounded font-medium hover:bg-green-200">
                        Accept
                      </button>
                      <button onClick={e => { e.stopPropagation(); review(r.id); }}
                        className="px-2 py-0.5 text-[11px] bg-amber-100 text-amber-700 rounded font-medium hover:bg-amber-200">
                        Review
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <p className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wide">All Recommendations</p>
        {loading ? <LoadingState /> : (
          <DataTable columns={COLUMNS} data={filtered} onRowClick={setSelected} />
        )}
      </div>

      {/* Detail Drawer */}
      <DetailsDrawer open={!!selected} onClose={() => setSelected(null)} title="Recommendation Details">
        {selected && (
          <div className="space-y-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <p className="font-semibold text-slate-900 dark:text-slate-100">{selected.area}</p>
              <p className="text-xs text-slate-500 mt-0.5">{selected.zone}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-base">{TYPE_ICON[selected.recommendationType]}</span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{selected.recommendationType}</span>
              </div>
            </div>

            {[
              ['Recommendation ID',    selected.id],
              ['Priority',             selected.priority],
              ['Estimated Cost',       selected.estimatedCost],
              ['Current Status',       getStatus(selected)],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-2 border-b border-slate-100 dark:border-slate-700 last:border-0">
                <span className="text-xs text-slate-500">{label}</span>
                <span className="text-xs font-medium text-slate-800 dark:text-slate-200">{value}</span>
              </div>
            ))}

            <div>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Reason</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700 rounded-lg p-3 leading-relaxed">{selected.reason}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Expected Improvement</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 bg-green-50 dark:bg-green-900/20 rounded-lg p-3 leading-relaxed">{selected.expectedImprovement}</p>
            </div>

            {getStatus(selected) === 'pending' && (
              <div className="flex gap-2 pt-2">
                <button onClick={() => accept(selected.id)} className="btn-primary flex-1 justify-center text-xs py-2">
                  <CheckCircle2 size={14} /> Accept
                </button>
                <button onClick={() => review(selected.id)} className="btn-secondary flex-1 justify-center text-xs py-2">
                  <RotateCcw size={14} /> Mark for Review
                </button>
              </div>
            )}
          </div>
        )}
      </DetailsDrawer>
    </div>
  );
}
