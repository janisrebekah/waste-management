import { useState, useEffect, Suspense, lazy } from 'react';
import { AlertTriangle, Filter, Search } from 'lucide-react';
import { getHotspots } from '../../services/api';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/tables/DataTable';
import DetailsDrawer from '../../components/modals/DetailsDrawer';
import StatusBadge from '../../components/ui/StatusBadge';
import { CardSkeleton, LoadingState } from '../../components/ui/States';
import { clsx } from 'clsx';
import { riskColors } from '../../utils/riskColors';

const WasteMap = lazy(() => import('../../components/maps/WasteMap'));

const COLUMNS = [
  { key: 'area',      header: 'Area',              sortable: true  },
  { key: 'zone',      header: 'Zone',              sortable: true  },
  { key: 'riskScore', header: 'Risk Score',        sortable: true,
    render: (v, row) => (
      <div className="flex items-center gap-2">
        <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full rounded-full" style={{ width: `${v}%`, backgroundColor: riskColors[row.riskLevel]?.hex }} />
        </div>
        <span className="font-medium text-slate-700 dark:text-slate-300">{v}%</span>
      </div>
    )
  },
  { key: 'wasteVolume', header: 'Waste (t/day)', sortable: true,
    render: v => <span>{v} t</span>
  },
  { key: 'complaints',  header: 'Complaints',   sortable: true },
  { key: 'collectionFrequency', header: 'Collection Freq.' },
  { key: 'riskLevel',   header: 'Risk Level',
    render: v => <StatusBadge status={v} />
  },
  { key: 'recommendedAction', header: 'Recommended Action',
    render: v => <span className="text-xs text-slate-500 dark:text-slate-400 max-w-xs truncate block" title={v}>{v}</span>
  },
];

export default function HotspotsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [riskFilter, setRiskFilter] = useState('all');
  const [zoneFilter, setZoneFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [flyTo, setFlyTo] = useState(null);

  useEffect(() => {
    getHotspots().then(d => { setData(d); setLoading(false); });
  }, []);

  const zones = data ? [...new Set(data.hotspots.map(h => h.zone))].sort() : [];

  const filtered = data?.hotspots.filter(h => {
    if (riskFilter !== 'all' && h.riskLevel !== riskFilter) return false;
    if (zoneFilter !== 'all' && h.zone !== zoneFilter) return false;
    if (search && !h.area.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }) || [];

  const handleRowClick = (row) => {
    setSelected(row);
    setFlyTo([row.lat, row.lng]);
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Hotspot Prediction" subtitle="AI-identified illegal waste dumping risk areas">
        <span className="badge-high badge">{data?.summary.high || 0} High Risk</span>
        <span className="badge-medium badge">{data?.summary.medium || 0} Medium Risk</span>
        <span className="badge-low badge">{data?.summary.low || 0} Low Risk</span>
      </PageHeader>

      {/* Summary Cards */}
      {loading ? <CardSkeleton count={3} /> : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'High Risk Zones',   count: data.summary.high,   level: 'high',   desc: 'Immediate action required' },
            { label: 'Medium Risk Zones', count: data.summary.medium, level: 'medium', desc: 'Monitor and prepare' },
            { label: 'Low Risk Zones',    count: data.summary.low,    level: 'low',    desc: 'Normal monitoring' },
          ].map(s => (
            <div key={s.level} className={clsx('card p-4 border-l-4', {
              'border-l-red-500': s.level === 'high',
              'border-l-amber-400': s.level === 'medium',
              'border-l-green-500': s.level === 'low',
            })}>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.count}</p>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{s.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{s.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* Map + Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Filters */}
        <div className="card p-4 space-y-3">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Filter size={14} /> Filters
          </p>
          <div>
            <label className="text-xs text-slate-500 mb-1 block">Search Area</label>
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search area…"
                className="input pl-8 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1 block">Risk Level</label>
            <select value={riskFilter} onChange={e => setRiskFilter(e.target.value)} className="select w-full text-sm">
              <option value="all">All Levels</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1 block">Zone</label>
            <select value={zoneFilter} onChange={e => setZoneFilter(e.target.value)} className="select w-full text-sm">
              <option value="all">All Zones</option>
              {zones.map(z => <option key={z} value={z}>{z}</option>)}
            </select>
          </div>

          {/* Legend */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
            <p className="text-xs font-medium text-slate-500 mb-2">Map Legend</p>
            {[
              { color: '#ef4444', label: 'High Risk Hotspot' },
              { color: '#f59e0b', label: 'Medium Risk Hotspot' },
              { color: '#22c55e', label: 'Low Risk Hotspot' },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-2 mb-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: l.color, opacity: 0.7 }} />
                <span className="text-xs text-slate-600 dark:text-slate-400">{l.label}</span>
              </div>
            ))}
            <p className="text-[10px] text-slate-400 mt-2">Circle size = risk score</p>
          </div>

          {/* Stats */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-700 space-y-1.5">
            <p className="text-xs font-medium text-slate-500">Showing {filtered.length} of {data?.hotspots.length || 0} hotspots</p>
          </div>
        </div>

        {/* Map */}
        <div className="lg:col-span-2 card overflow-hidden" style={{ height: 380 }}>
          {loading ? (
            <div className="h-full flex items-center justify-center text-slate-400 text-sm animate-pulse">Loading map…</div>
          ) : (
            <Suspense fallback={<div className="h-full flex items-center justify-center text-slate-400 text-sm">Loading map…</div>}>
              <WasteMap
                height="100%"
                zoom={11}
                hotspots={filtered}
                flyTo={flyTo}
                onHotspotClick={setSelected}
              />
            </Suspense>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="card p-4">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Hotspot Details Table</p>
        {loading ? <LoadingState /> : (
          <DataTable
            columns={COLUMNS}
            data={filtered}
            onRowClick={handleRowClick}
            emptyMessage="No hotspots match the current filters"
          />
        )}
      </div>

      {/* Detail Drawer */}
      <DetailsDrawer open={!!selected} onClose={() => setSelected(null)} title="Hotspot Details">
        {selected && (
          <div className="space-y-4">
            <div className={clsx('p-3 rounded-lg border-l-4', {
              'border-l-red-500 bg-red-50 dark:bg-red-900/20': selected.riskLevel === 'high',
              'border-l-amber-400 bg-amber-50 dark:bg-amber-900/20': selected.riskLevel === 'medium',
              'border-l-green-500 bg-green-50 dark:bg-green-900/20': selected.riskLevel === 'low',
            })}>
              <p className="text-base font-bold text-slate-900 dark:text-slate-100">{selected.area}</p>
              <div className="flex items-center gap-2 mt-1">
                <StatusBadge status={selected.riskLevel} />
                <span className="text-xs text-slate-500">{selected.zone}</span>
              </div>
            </div>

            {[
              ['Hotspot ID',            selected.id],
              ['Risk Score',            `${selected.riskScore}%`],
              ['Waste Volume',          `${selected.wasteVolume} tonnes/day`],
              ['Complaint Count',       selected.complaints],
              ['Historical Frequency',  `${selected.historicalFreq} incidents/year`],
              ['Collection Frequency',  selected.collectionFrequency],
              ['Area Type',             selected.areaType],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-2 border-b border-slate-100 dark:border-slate-700 last:border-0">
                <span className="text-xs text-slate-500">{label}</span>
                <span className="text-xs font-medium text-slate-800 dark:text-slate-200 text-right">{value}</span>
              </div>
            ))}

            <div className="mt-4">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">Recommended Action</p>
              <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg text-xs text-primary-800 dark:text-primary-300 leading-relaxed">
                {selected.recommendedAction}
              </div>
            </div>

            {/* Risk bar */}
            <div className="mt-2">
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>Risk Score</span>
                <span className="font-medium">{selected.riskScore}%</span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${selected.riskScore}%`, backgroundColor: riskColors[selected.riskLevel]?.hex }}
                />
              </div>
            </div>
          </div>
        )}
      </DetailsDrawer>
    </div>
  );
}
