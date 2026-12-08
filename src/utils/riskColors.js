// ─── Utility: Risk Colors & Labels ─────────────────────────────────────────
export const riskColors = {
  high:   { bg: 'bg-red-100',    text: 'text-red-700',    border: 'border-red-300',    dot: 'bg-red-500',    hex: '#ef4444' },
  medium: { bg: 'bg-amber-100',  text: 'text-amber-700',  border: 'border-amber-300',  dot: 'bg-amber-500',  hex: '#f59e0b' },
  low:    { bg: 'bg-green-100',  text: 'text-green-700',  border: 'border-green-300',  dot: 'bg-green-500',  hex: '#22c55e' },
};

export const statusColors = {
  'completed':   { bg: 'bg-green-100',  text: 'text-green-700'  },
  'in-progress': { bg: 'bg-blue-100',   text: 'text-blue-700'   },
  'scheduled':   { bg: 'bg-slate-100',  text: 'text-slate-600'  },
  'delayed':     { bg: 'bg-red-100',    text: 'text-red-700'    },
  'maintenance': { bg: 'bg-orange-100', text: 'text-orange-700' },
  'pending':     { bg: 'bg-amber-100',  text: 'text-amber-700'  },
  'accepted':    { bg: 'bg-green-100',  text: 'text-green-700'  },
  'in-review':   { bg: 'bg-purple-100', text: 'text-purple-700' },
  'normal':      { bg: 'bg-slate-100',  text: 'text-slate-600'  },
  'overflow-prone': { bg: 'bg-red-100', text: 'text-red-700'    },
};

export const getRiskBadgeClass = (level) => {
  const map = { high: 'badge-high', medium: 'badge-medium', low: 'badge-low' };
  return map[level] || 'badge-slate';
};

export const leafletRiskColor = (level) => {
  return { high: '#ef4444', medium: '#f59e0b', low: '#22c55e' }[level] || '#94a3b8';
};
