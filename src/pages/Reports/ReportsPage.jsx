import { useState } from 'react';
import { Download, Eye, FileText, CheckCircle2, Clock } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import StatusBadge from '../../components/ui/StatusBadge';

const REPORTS = [
  {
    id: 'RPT-001', name: 'Waste Collection Report',       period: 'August 2026',
    generated: '2026-08-24', status: 'completed', size: '2.4 MB',
    description: 'Comprehensive weekly collection data across all 5 zones with zone-wise breakdown.',
  },
  {
    id: 'RPT-002', name: 'Hotspot Risk Analysis Report',  period: 'August 2026',
    generated: '2026-08-24', status: 'completed', size: '1.8 MB',
    description: 'Random Forest risk predictions for all 14 active hotspots with trend analysis.',
  },
  {
    id: 'RPT-003', name: 'Bin Infrastructure Report',     period: 'August 2026',
    generated: '2026-08-23', status: 'completed', size: '1.2 MB',
    description: 'Current bin utilization rates, overflow incidents, and placement recommendations.',
  },
  {
    id: 'RPT-004', name: 'Vehicle Route Efficiency Report',period: 'August 2026',
    generated: '2026-08-23', status: 'completed', size: '980 KB',
    description: 'OR-Tools VRP optimized route metrics: distances, fuel savings, truck utilization.',
  },
  {
    id: 'RPT-005', name: 'Monthly Performance Summary',   period: 'July 2026',
    generated: '2026-08-01', status: 'completed', size: '3.1 MB',
    description: 'End-of-month executive summary with KPIs, efficiency trends, and recommendations.',
  },
  {
    id: 'RPT-006', name: 'Adaptive Schedule Report',     period: 'August 2026',
    generated: '—', status: 'pending', size: '—',
    description: 'AI-generated adaptive collection schedule for next 30 days based on predictions.',
  },
  {
    id: 'RPT-007', name: 'Festival Waste Management Plan',period: 'Sep 2026',
    generated: '—', status: 'pending', size: '—',
    description: 'Seasonal planning report for Panguni Uthiram and Ganesh Chaturthi events.',
  },
];

export default function ReportsPage() {
  const [viewReport, setViewReport] = useState(null);

  const handleDownload = (report) => {
    const content = `${report.name}\n${'='.repeat(report.name.length)}\n\nPeriod: ${report.period}\nGenerated: ${report.generated}\nReport ID: ${report.id}\n\n${report.description}\n\n[Mock Report - GCC WasteOps Dashboard]\nData sourced from Greater Chennai Corporation Municipal Waste Management System.`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = `${report.id}_${report.name.replace(/\s+/g, '_')}.txt`;
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Reports" subtitle="Municipal waste management reports and exports">
        <button className="btn-primary text-xs px-3 py-1.5">Generate New Report</button>
      </PageHeader>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Reports',  count: REPORTS.length,  icon: FileText },
          { label: 'Completed',      count: REPORTS.filter(r => r.status === 'completed').length, icon: CheckCircle2 },
          { label: 'Pending',        count: REPORTS.filter(r => r.status === 'pending').length,   icon: Clock },
          { label: 'This Month',     count: REPORTS.filter(r => r.period.includes('August 2026')).length, icon: FileText },
        ].map(s => (
          <div key={s.label} className="card p-4 flex items-center gap-3">
            <s.icon size={20} className="text-primary-600 dark:text-primary-400 shrink-0" />
            <div>
              <p className="text-xl font-bold text-slate-900 dark:text-slate-100">{s.count}</p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {REPORTS.map(r => (
          <div key={r.id} className="card p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <div className="w-9 h-9 bg-primary-50 dark:bg-primary-900/30 rounded-lg flex items-center justify-center shrink-0">
                  <FileText size={16} className="text-primary-700 dark:text-primary-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-tight">{r.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{r.id} · {r.period}</p>
                </div>
              </div>
              <StatusBadge status={r.status} className="shrink-0" />
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">{r.description}</p>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700">
              <div className="text-[11px] text-slate-400">
                {r.generated !== '—' ? `Generated: ${r.generated}` : 'Not yet generated'} {r.size !== '—' && `· ${r.size}`}
              </div>
              <div className="flex gap-2">
                {r.status === 'completed' && (
                  <>
                    <button onClick={() => setViewReport(r)}
                      className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700">
                      <Eye size={12} /> View
                    </button>
                    <button onClick={() => handleDownload(r)}
                      className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg bg-primary-800 text-white hover:bg-primary-700">
                      <Download size={12} /> Download
                    </button>
                  </>
                )}
                {r.status === 'pending' && (
                  <button className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-600 text-slate-400 cursor-not-allowed">
                    <Clock size={12} /> Pending
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View Modal */}
      {viewReport && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="card max-w-lg w-full p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-primary-50 dark:bg-primary-900/30 rounded-lg flex items-center justify-center shrink-0">
                <FileText size={18} className="text-primary-700 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{viewReport.name}</h3>
                <p className="text-xs text-slate-500">{viewReport.id} · {viewReport.period}</p>
              </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-4 text-xs text-slate-600 dark:text-slate-300 space-y-2 font-mono">
              <p className="font-bold">{viewReport.name}</p>
              <p>Period: {viewReport.period}</p>
              <p>Generated: {viewReport.generated}</p>
              <p>Report ID: {viewReport.id}</p>
              <p className="pt-2">{viewReport.description}</p>
              <p className="pt-2 text-slate-400">[Mock Report — GCC WasteOps Dashboard]</p>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => handleDownload(viewReport)} className="btn-primary flex-1 justify-center text-xs">
                <Download size={13} /> Download
              </button>
              <button onClick={() => setViewReport(null)} className="btn-secondary flex-1 justify-center text-xs">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
