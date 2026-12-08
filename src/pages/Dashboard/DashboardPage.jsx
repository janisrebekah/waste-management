import { useEffect, useState, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2, AlertTriangle, Activity, Truck, Calendar,
  CheckCircle2, TrendingUp, Package, ArrowRight, MapPin,
} from 'lucide-react';
import { getDashboardData } from '../../services/api';
import KPICard from '../../components/cards/KPICard';
import PageHeader from '../../components/ui/PageHeader';
import { CardSkeleton } from '../../components/ui/States';
import StatusBadge from '../../components/ui/StatusBadge';
import { clsx } from 'clsx';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { dailyWasteData, hotspotDistribution, collectionEfficiencyData } from '../../data/mockData/analyticsData';

const WasteMap = lazy(() => import('../../components/maps/WasteMap'));
import { hotspots } from '../../data/mockData/hotspotData';
import { bins } from '../../data/mockData/binData';

const KPI_META = [
  { key: 'totalWasteCollected', title: 'Total Waste Collected',  icon: Trash2,     color: 'primary' },
  { key: 'activeHotspots',      title: 'Active Hotspots',        icon: AlertTriangle, color: 'amber'  },
  { key: 'highRiskAreas',       title: 'High-Risk Areas',        icon: Activity,   color: 'red'     },
  { key: 'overflowingBins',     title: 'Overflowing Bins',       icon: Package,    color: 'red'     },
  { key: 'collectionEfficiency',title: 'Collection Efficiency',   icon: CheckCircle2,color:'green'   },
  { key: 'activeTrucks',        title: 'Active Trucks',          icon: Truck,      color: 'blue'    },
  { key: 'todaysCollections',   title: "Today's Collections",    icon: Calendar,   color: 'primary' },
  { key: 'recommendedActions',  title: 'Recommended Actions',    icon: TrendingUp, color: 'purple'  },
];

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardData().then(d => { setData(d); setLoading(false); });
  }, []);

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      <PageHeader title="Municipal Operations Dashboard" subtitle={`Greater Chennai Corporation · ${today}`}>
        <span className="badge-blue badge text-xs">Live Operations</span>
      </PageHeader>

      {/* KPI Cards */}
      {loading ? <CardSkeleton count={8} /> : (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KPI_META.map(({ key, title, icon, color }) => (
            <KPICard
              key={key}
              title={title}
              value={data.kpis[key]?.value}
              change={data.kpis[key]?.change}
              trend={data.kpis[key]?.trend}
              icon={icon}
              color={color}
            />
          ))}
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Waste trend */}
        <div className="card p-4 lg:col-span-2">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Daily Waste Generation & Collection (MT)</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={dailyWasteData} margin={{ top: 5, right: 10, bottom: 0, left: -10 }}>
              <defs>
                <linearGradient id="gen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="col" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="wasteGenerated" stroke="#f59e0b" fill="url(#gen)" name="Generated" dot={false} />
              <Area type="monotone" dataKey="wasteCollected" stroke="#22c55e" fill="url(#col)" name="Collected" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Hotspot distribution */}
        <div className="card p-4">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Hotspot Distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={hotspotDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                {hotspotDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [v, n]} contentStyle={{ fontSize: 12 }} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Collection Efficiency + Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Efficiency bar */}
        <div className="card p-4">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Collection Efficiency vs Target</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={collectionEfficiencyData} margin={{ top: 5, right: 10, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis domain={[70, 95]} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ fontSize: 12 }} />
              <Bar dataKey="efficiency" fill="#166534" radius={[3, 3, 0, 0]} name="Efficiency %" />
              <Bar dataKey="target" fill="#86efac" radius={[3, 3, 0, 0]} name="Target %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Mini map */}
        <div className="lg:col-span-2 card overflow-hidden" style={{ height: 280 }}>
          <Suspense fallback={<div className="h-full flex items-center justify-center text-slate-400 text-sm">Loading map…</div>}>
            <WasteMap
              height="100%"
              zoom={11}
              hotspots={hotspots.filter(h => h.riskLevel === 'high')}
              bins={bins.filter(b => b.status === 'overflow-prone')}
            />
          </Suspense>
          <div className="absolute bottom-2 left-2 text-[10px] bg-white/90 dark:bg-slate-800/90 px-2 py-1 rounded-md shadow text-slate-500">
            High-risk hotspots + overflow bins
          </div>
        </div>
      </div>

      {/* Priority Actions + Activity */}
      {!loading && data && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Priority Actions */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Priority Actions</p>
              <span className="badge-high badge">{data.priorityActions.filter(a => a.level === 'high').length} urgent</span>
            </div>
            <div className="space-y-2">
              {data.priorityActions.map((a, i) => (
                <Link
                  key={a.id}
                  to={a.link}
                  className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors group"
                >
                  <span className="text-xs font-bold text-slate-400 w-4 shrink-0 mt-0.5">{i + 1}</span>
                  <div className={clsx('w-2 h-2 rounded-full mt-1.5 shrink-0', {
                    'bg-red-500': a.level === 'high',
                    'bg-amber-400': a.level === 'medium',
                    'bg-green-500': a.level === 'low',
                  })} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug">{a.text}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{a.module}</p>
                  </div>
                  <ArrowRight size={12} className="text-slate-300 group-hover:text-primary-500 shrink-0 mt-0.5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card p-4">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3">Recent Activity</p>
            <div className="space-y-2.5">
              {data.recentActivities.map(a => (
                <div key={a.id} className="flex items-start gap-3">
                  <span className="text-[10px] text-slate-400 font-medium w-12 shrink-0 mt-0.5">{a.time}</span>
                  <div className={clsx('w-1.5 h-1.5 rounded-full mt-1.5 shrink-0', {
                    'bg-green-500': a.status === 'completed',
                    'bg-red-500':   a.status === 'alert',
                    'bg-amber-400': a.status === 'warning',
                    'bg-blue-400':  a.status === 'info',
                  })} />
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
