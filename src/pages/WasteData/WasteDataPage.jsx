import { useState } from 'react';
import { Search, Upload, Download } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { wasteRecords } from '../../data/mockData/wasteData';

const COLUMNS = [
  { key: 'id',         header: 'Record ID',   sortable: true, width: 'w-24' },
  { key: 'date',       header: 'Date',        sortable: true },
  { key: 'zone',       header: 'Zone',        sortable: true },
  { key: 'area',       header: 'Area',        sortable: true },
  { key: 'wasteQty',   header: 'Waste (MT)', sortable: true,
    render: v => `${v} MT` },
  { key: 'binId',      header: 'Bin ID',      sortable: true },
  { key: 'status',     header: 'Status',
    render: v => <StatusBadge status={v.toLowerCase()} /> },
  { key: 'riskLevel',  header: 'Risk Level',
    render: v => <StatusBadge status={v} /> },
];

const ZONES = ['All Zones', 'North Zone', 'Central Zone', 'South Zone', 'East Zone', 'West Zone'];
const STATUSES = ['All', 'Collected', 'Pending', 'Delayed', 'In Progress'];
const RISKS = ['All', 'high', 'medium', 'low'];

export default function WasteDataPage() {
  const [search, setSearch]   = useState('');
  const [zone, setZone]       = useState('All Zones');
  const [status, setStatus]   = useState('All');
  const [risk, setRisk]       = useState('All');
  const [uploadMsg, setUploadMsg] = useState('');

  const filtered = wasteRecords.filter(r => {
    if (search && !r.area.toLowerCase().includes(search.toLowerCase()) && !r.id.includes(search)) return false;
    if (zone   !== 'All Zones' && r.zone   !== zone)           return false;
    if (status !== 'All'       && r.status !== status)         return false;
    if (risk   !== 'All'       && r.riskLevel !== risk)        return false;
    return true;
  });

  const simulateUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadMsg(`✓ "${file.name}" uploaded (${(file.size / 1024).toFixed(1)} KB). Mock processing complete — 0 records added to demo data.`);
    setTimeout(() => setUploadMsg(''), 5000);
    e.target.value = '';
  };

  const exportCSV = () => {
    const headers = ['Record ID', 'Date', 'Zone', 'Area', 'Waste (MT)', 'Bin ID', 'Status', 'Risk Level'];
    const rows = filtered.map(r => [r.id, r.date, r.zone, r.area, r.wasteQty, r.binId, r.status, r.riskLevel]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'waste_data_export.csv'; a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Waste Data Management" subtitle="Centralized waste collection records for all zones">
        <label className="btn-secondary text-xs px-3 py-1.5 cursor-pointer flex items-center gap-1.5">
          <Upload size={13} /> Upload CSV
          <input type="file" accept=".csv" className="hidden" onChange={simulateUpload} />
        </label>
        <button onClick={exportCSV} className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1.5">
          <Download size={13} /> Export CSV
        </button>
      </PageHeader>

      {uploadMsg && (
        <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-800 rounded-xl text-xs text-green-700 dark:text-green-400">
          {uploadMsg}
        </div>
      )}

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search area, record ID…" className="input pl-8 text-sm" />
        </div>
        <select value={zone} onChange={e => setZone(e.target.value)} className="select text-sm">
          {ZONES.map(z => <option key={z}>{z}</option>)}
        </select>
        <select value={status} onChange={e => setStatus(e.target.value)} className="select text-sm">
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={risk} onChange={e => setRisk(e.target.value)} className="select text-sm">
          {RISKS.map(r => <option key={r} value={r} className="capitalize">{r === 'All' ? 'All Risks' : r.charAt(0).toUpperCase() + r.slice(1) + ' Risk'}</option>)}
        </select>
        <p className="text-xs text-slate-400 ml-auto">{filtered.length} of {wasteRecords.length} records</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Collected',   count: filtered.filter(r => r.status === 'Collected').length,   color: 'border-green-500' },
          { label: 'Pending',     count: filtered.filter(r => r.status === 'Pending').length,     color: 'border-amber-400' },
          { label: 'Delayed',     count: filtered.filter(r => r.status === 'Delayed').length,     color: 'border-red-500'   },
          { label: 'In Progress', count: filtered.filter(r => r.status === 'In Progress').length, color: 'border-blue-400'  },
        ].map(s => (
          <div key={s.label} className={`card p-3 border-l-4 ${s.color}`}>
            <p className="text-xl font-bold text-slate-900 dark:text-slate-100">{s.count}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="card p-4">
        <DataTable columns={COLUMNS} data={filtered} emptyMessage="No records match the current filters" />
      </div>
    </div>
  );
}
