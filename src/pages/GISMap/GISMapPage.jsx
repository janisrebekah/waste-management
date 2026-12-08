import { Suspense, lazy, useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { hotspots } from '../../data/mockData/hotspotData';
import { bins, binRecommendations } from '../../data/mockData/binData';
import { routes } from '../../data/mockData/routeData';
import { clsx } from 'clsx';

const WasteMap = lazy(() => import('../../components/maps/WasteMap'));

const LAYERS = [
  { key: 'hotspots',        label: 'Risk Hotspots',    color: 'bg-red-500'    },
  { key: 'bins',            label: 'Existing Bins',    color: 'bg-blue-500'   },
  { key: 'recommendations', label: 'Recommended Bins', color: 'bg-purple-500' },
  { key: 'routes',          label: 'Truck Routes',     color: 'bg-slate-500'  },
];

export default function GISMapPage() {
  const [activeLayers, setActiveLayers] = useState({ hotspots: true, bins: true, recommendations: true, routes: false });
  const [riskFilter, setRiskFilter] = useState('all');
  const [zoneFilter, setZoneFilter] = useState('all');

  const zones = [...new Set(hotspots.map(h => h.zone))].sort();

  const filteredHotspots = hotspots.filter(h => {
    if (riskFilter !== 'all' && h.riskLevel !== riskFilter) return false;
    if (zoneFilter !== 'all' && h.zone !== zoneFilter) return false;
    return true;
  });

  const allRoutes = Object.values(routes);

  return (
    <div className="space-y-4">
      <PageHeader title="GIS Operations Map" subtitle="Live spatial overview — Chennai Municipal Corporation">
        <span className="badge-blue badge text-xs">OpenStreetMap</span>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Controls */}
        <div className="card p-4 space-y-4 lg:col-span-1">
          <div>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide mb-2">Map Layers</p>
            <div className="space-y-2">
              {LAYERS.map(l => (
                <label key={l.key} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeLayers[l.key]}
                    onChange={e => setActiveLayers(p => ({ ...p, [l.key]: e.target.checked }))}
                    className="w-4 h-4 rounded"
                  />
                  <div className={clsx('w-3 h-3 rounded-full shrink-0', l.color)} />
                  <span className="text-xs text-slate-700 dark:text-slate-300">{l.label}</span>
                </label>
              ))}
            </div>
          </div>

          <hr className="border-slate-200 dark:border-slate-700" />

          <div>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide mb-2">Filters</p>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Risk Level</label>
                <select value={riskFilter} onChange={e => setRiskFilter(e.target.value)} className="select w-full text-xs">
                  <option value="all">All Risks</option>
                  <option value="high">High Risk</option>
                  <option value="medium">Medium Risk</option>
                  <option value="low">Low Risk</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Zone</label>
                <select value={zoneFilter} onChange={e => setZoneFilter(e.target.value)} className="select w-full text-xs">
                  <option value="all">All Zones</option>
                  {zones.map(z => <option key={z} value={z}>{z}</option>)}
                </select>
              </div>
            </div>
          </div>

          <hr className="border-slate-200 dark:border-slate-700" />

          {/* Legend */}
          <div>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide mb-2">Legend</p>
            {[
              { color: '#ef4444', label: 'High Risk Zone',      opacity: 0.7 },
              { color: '#f59e0b', label: 'Medium Risk Zone',    opacity: 0.7 },
              { color: '#22c55e', label: 'Low Risk Zone',       opacity: 0.7 },
              { color: '#3b82f6', label: 'Existing Bin (B)',    opacity: 1   },
              { color: '#8b5cf6', label: 'Recommended Bin (R)', opacity: 1   },
              { color: '#166534', label: 'Route Start',         opacity: 1   },
              { color: '#dc2626', label: 'Route End',           opacity: 1   },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-2 mb-1.5">
                <div className="w-3 h-3 rounded-full border border-white shadow-sm shrink-0" style={{ backgroundColor: l.color, opacity: l.opacity }} />
                <span className="text-[11px] text-slate-600 dark:text-slate-400">{l.label}</span>
              </div>
            ))}
          </div>

          <hr className="border-slate-200 dark:border-slate-700" />

          {/* Stats */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">Visible</p>
            <div className="text-xs text-slate-600 dark:text-slate-400 space-y-0.5">
              <p>{filteredHotspots.length} hotspots</p>
              <p>{bins.length} bins</p>
              <p>{binRecommendations.length} recommendations</p>
              <p>{allRoutes.length} routes</p>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="lg:col-span-3 card overflow-hidden" style={{ height: 600 }}>
          <Suspense fallback={<div className="h-full flex items-center justify-center text-slate-400">Loading map…</div>}>
            <WasteMap
              height="100%"
              zoom={11}
              center={[13.0500, 80.2200]}
              hotspots={activeLayers.hotspots ? filteredHotspots : []}
              bins={activeLayers.bins ? bins : []}
              recommendations={activeLayers.recommendations ? binRecommendations : []}
              routes={activeLayers.routes ? allRoutes : []}
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
