import { useState, useEffect, Suspense, lazy } from 'react';
import { Zap, MapPin, Clock, Fuel, Package, Navigation } from 'lucide-react';
import { getRoutes } from '../../services/api';
import PageHeader from '../../components/ui/PageHeader';
import { CardSkeleton } from '../../components/ui/States';
import StatusBadge from '../../components/ui/StatusBadge';
import { clsx } from 'clsx';

const WasteMap = lazy(() => import('../../components/maps/WasteMap'));

export default function RoutesPage() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTruck, setSelectedTruck] = useState(null);
  const [optimizing, setOptimizing]       = useState(false);
  const [optimized, setOptimized]         = useState(false);

  useEffect(() => {
    getRoutes().then(d => {
      setData(d);
      setLoading(false);
      setSelectedTruck(d.trucks[1]); // default: W-102 (in-progress)
    });
  }, []);

  const route = selectedTruck ? data?.routes[selectedTruck.assignedRoute] : null;

  const handleOptimize = () => {
    setOptimizing(true);
    setTimeout(() => { setOptimizing(false); setOptimized(true); }, 1400);
  };

  const allRoutes = data ? Object.values(data.routes) : [];
  const displayedRoutes = route ? [route] : allRoutes;

  return (
    <div className="space-y-5">
      <PageHeader title="Route Optimization" subtitle="OR-Tools Vehicle Routing Problem (VRP) simulation">
        {selectedTruck && (
          <button
            onClick={handleOptimize}
            disabled={optimizing || selectedTruck?.status === 'maintenance'}
            className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1.5"
          >
            <Zap size={13} className={optimizing ? 'animate-spin' : ''} />
            {optimizing ? 'Optimizing…' : optimized ? 'Re-Optimize Route' : 'Optimize Route'}
          </button>
        )}
      </PageHeader>

      {optimized && (
        <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-800 rounded-xl text-xs text-green-700 dark:text-green-400 flex items-center gap-2">
          <Zap size={14} />
          Route optimized! Estimated fuel saving improved by 3.5%. Total distance reduced by 1.2 km.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Truck List */}
        <div className="lg:col-span-1 space-y-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide px-1">Fleet ({data?.trucks.length || 0} trucks)</p>
          {loading ? <CardSkeleton count={4} /> : data?.trucks.map(truck => (
            <button
              key={truck.id}
              onClick={() => { if (truck.status !== 'maintenance') { setSelectedTruck(truck); setOptimized(false); } }}
              className={clsx(
                'w-full card p-3 text-left transition-all',
                truck.id === selectedTruck?.id
                  ? 'border-primary-500 ring-1 ring-primary-500'
                  : 'hover:border-slate-300 dark:hover:border-slate-500',
                truck.status === 'maintenance' && 'opacity-50 cursor-not-allowed',
              )}
            >
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{truck.id}</p>
                <StatusBadge status={truck.status} />
              </div>
              <p className="text-xs text-slate-500 truncate">{truck.driver}</p>
              <p className="text-xs text-slate-500">{truck.zone}</p>
              <div className="mt-2">
                <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                  <span>Load</span>
                  <span>{Math.round((truck.currentLoad / truck.capacity) * 100)}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={clsx('h-full rounded-full', {
                      'bg-red-500': (truck.currentLoad / truck.capacity) > 0.85,
                      'bg-amber-400': (truck.currentLoad / truck.capacity) > 0.6,
                      'bg-green-500': (truck.currentLoad / truck.capacity) <= 0.6,
                    })}
                    style={{ width: `${(truck.currentLoad / truck.capacity) * 100}%` }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Map */}
        <div className="lg:col-span-3 card overflow-hidden" style={{ height: 480 }}>
          {loading ? (
            <div className="h-full flex items-center justify-center text-slate-400 text-sm animate-pulse">Loading map…</div>
          ) : (
            <Suspense fallback={<div className="h-full flex items-center justify-center text-slate-400 text-sm">Loading map…</div>}>
              <WasteMap
                height="100%"
                zoom={12}
                center={route ? [route.startPoint.lat, route.startPoint.lng] : [13.0827, 80.2096]}
                routes={displayedRoutes}
                selectedRoute={route?.id}
              />
            </Suspense>
          )}
        </div>
      </div>

      {/* Route Summary */}
      {route && !loading && (
        <div className="card p-4">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">
            Route Summary — {selectedTruck.id} ({selectedTruck.zone})
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
            {[
              { icon: Navigation, label: 'Distance',     value: `${optimized ? (route.distance - 1.2).toFixed(1) : route.distance} km` },
              { icon: Clock,      label: 'Est. Time',    value: `${optimized ? route.estimatedTime - 4 : route.estimatedTime} min` },
              { icon: MapPin,     label: 'Stops',        value: route.stops },
              { icon: Package,    label: 'Utilization',  value: `${route.utilization}%` },
              { icon: Fuel,       label: 'Fuel Est.',    value: route.fuelEstimate },
              { icon: Zap,        label: 'Fuel Saving',  value: optimized ? '25.5%' : route.fuelSaving },
            ].map(stat => (
              <div key={stat.label} className="bg-slate-50 dark:bg-slate-700 rounded-xl p-3 text-center">
                <stat.icon size={16} className="text-primary-600 mx-auto mb-1" />
                <p className="text-lg font-bold text-slate-900 dark:text-slate-100">{stat.value}</p>
                <p className="text-[10px] text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Waypoints */}
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Collection Stops</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {[
              { name: route.startPoint.name, collected: true, isStart: true },
              ...route.waypoints,
              { name: route.endPoint.name, collected: false, isEnd: true },
            ].map((wp, i) => (
              <div key={i} className={clsx(
                'flex items-center gap-2 px-3 py-2 rounded-lg text-xs',
                wp.isStart ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-800 dark:text-primary-300 font-medium' :
                wp.isEnd   ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 font-medium' :
                wp.collected ? 'bg-green-50 dark:bg-green-900/20 text-green-700' :
                'text-slate-600 dark:text-slate-400'
              )}>
                <span className="font-bold shrink-0 w-5 text-center text-[10px] text-slate-400">{i}</span>
                <span className="flex-1 truncate">{wp.name}</span>
                {wp.isStart && <span className="shrink-0 text-[10px] font-semibold">START</span>}
                {wp.isEnd   && <span className="shrink-0 text-[10px] font-semibold">END</span>}
                {!wp.isStart && !wp.isEnd && (
                  wp.collected
                    ? <span className="shrink-0 text-[10px] text-green-600">✓</span>
                    : <span className="shrink-0 text-[10px] text-slate-400">○</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
