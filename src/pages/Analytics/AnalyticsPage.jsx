import { getAnalytics } from '../../services/api';
import { useEffect, useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { CardSkeleton } from '../../components/ui/States';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
  Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from 'recharts';

export default function AnalyticsPage() {
  const [data, setData]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState('week');

  useEffect(() => {
    getAnalytics().then(d => { setData(d); setLoading(false); });
  }, []);

  return (
    <div className="space-y-5">
      <PageHeader title="Analytics & Insights" subtitle="Comprehensive waste management performance metrics">
        <select value={range} onChange={e => setRange(e.target.value)} className="select text-sm">
          <option value="day">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="6months">Last 6 Months</option>
        </select>
      </PageHeader>

      {loading ? <CardSkeleton count={4} /> : (
        <>
          {/* Summary Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Waste (MT)',      value: '882 MT',  sub: 'This week'       },
              { label: 'Avg Efficiency',        value: '87.4%',   sub: '↑ 1.3% vs last' },
              { label: 'Active Hotspots',       value: 14,        sub: '↓ 2 resolved'   },
              { label: 'Bin Overflow Events',   value: 8,         sub: 'This week'       },
            ].map(s => (
              <div key={s.label} className="card p-4">
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.value}</p>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">{s.label}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card p-4">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Daily Waste Generation (MT)</p>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={data.dailyWaste}>
                  <defs>
                    <linearGradient id="ggrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="cgrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="wasteGenerated" stroke="#f59e0b" fill="url(#ggrad)" name="Generated" />
                  <Area type="monotone" dataKey="wasteCollected" stroke="#22c55e" fill="url(#cgrad)" name="Collected" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-4">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Zone-wise Waste Comparison (MT/day)</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={data.zoneWaste}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="zone" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  <Bar dataKey="daily" fill="#166534" radius={[4, 4, 0, 0]} name="Daily (MT)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="card p-4">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Hotspot Distribution</p>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={data.hotspotDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={72} dataKey="value" paddingAngle={3}>
                    {data.hotspotDistribution.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-4">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Collection Efficiency vs Target (%)</p>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={data.collectionEfficiency}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[75, 95]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="efficiency" stroke="#166534" strokeWidth={2} dot={{ r: 4 }} name="Efficiency" />
                  <Line type="monotone" dataKey="target" stroke="#86efac" strokeWidth={1.5} strokeDasharray="4 2" dot={false} name="Target" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-4">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Bin Utilization Distribution</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={data.binUtilization}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="range" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  <Bar dataKey="count" name="Bins" radius={[4, 4, 0, 0]}>
                    {data.binUtilization.map((_, i) => (
                      <Cell key={i} fill={['#22c55e','#4ade80','#f59e0b','#f97316','#ef4444'][i]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card p-4">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Monthly Trend (MT Collected)</p>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={data.monthlyTrend}>
                  <defs>
                    <linearGradient id="mgrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#166534" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#166534" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="waste" stroke="#166534" fill="url(#mgrad)" name="Waste (MT)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-4">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Truck Utilization (%)</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={data.truckUtilization} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <YAxis dataKey="truck" type="category" tick={{ fontSize: 11 }} width={40} />
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  <Bar dataKey="utilization" name="Utilization %" radius={[0, 4, 4, 0]}>
                    {data.truckUtilization.map((t, i) => (
                      <Cell key={i} fill={t.utilization > 75 ? '#ef4444' : t.utilization > 40 ? '#f59e0b' : '#22c55e'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
