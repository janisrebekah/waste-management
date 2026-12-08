export const formatDate = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const formatTime = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
};

export const formatDateTime = (iso) => `${formatDate(iso)}, ${formatTime(iso)}`;

export const formatPercent = (n) => `${Math.round(n)}%`;

export const capitalize = (str) => str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

export const titleCase = (str) =>
  str ? str.replace(/-/g, ' ').split(' ').map(w => capitalize(w)).join(' ') : '';
