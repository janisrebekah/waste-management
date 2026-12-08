// ─── Centralized Mock Data: Dashboard ──────────────────────────────────────
export const dashboardKPIs = {
  totalWasteCollected: { value: '842 MT', change: '+4.2%', trend: 'up' },
  activeHotspots:      { value: 14,        change: '-2',     trend: 'down' },
  highRiskAreas:       { value: 5,         change: '+1',     trend: 'up' },
  overflowingBins:     { value: 8,         change: '-3',     trend: 'down' },
  collectionEfficiency:{ value: '87.4%',   change: '+1.8%',  trend: 'up' },
  activeTrucks:        { value: 18,        change: '0',      trend: 'neutral' },
  todaysCollections:   { value: 63,        change: '+7',     trend: 'up' },
  recommendedActions:  { value: 11,        change: '+2',     trend: 'up' },
};

export const priorityActions = [
  { id: 1, level: 'high',   text: 'High-risk illegal dumping detected in Anna Nagar West',       module: 'Hotspots',         link: '/hotspots' },
  { id: 2, level: 'high',   text: 'New bin installation urgent at T. Nagar Bus Terminus',        module: 'Bin Recommendations', link: '/bin-recommendations' },
  { id: 3, level: 'medium', text: 'Truck W-103 route requires adjustment — Velachery',           module: 'Routes',           link: '/routes' },
  { id: 4, level: 'medium', text: 'Tambaram Zone requires additional collection frequency',       module: 'Schedules',        link: '/schedules' },
  { id: 5, level: 'medium', text: 'Bin B-204 at Koyambedu Market approaching overflow (92%)',    module: 'Bin Recommendations', link: '/bin-recommendations' },
  { id: 6, level: 'low',    text: 'Perungudi IT Corridor — smart bin sensors offline (3 units)', module: 'Waste Data',       link: '/waste-data' },
  { id: 7, level: 'low',    text: 'Monthly performance report due in 3 days',                    module: 'Reports',          link: '/reports' },
];

export const recentActivities = [
  { id: 1, time: '08:12', icon: 'truck',   text: 'Truck W-101 completed route — Adyar Zone', status: 'completed' },
  { id: 2, time: '08:35', icon: 'alert',   text: 'New hotspot flagged — Kotturpuram',          status: 'alert' },
  { id: 3, time: '09:00', icon: 'bin',     text: 'Bin B-118 overflow alert — Sowcarpet',       status: 'warning' },
  { id: 4, time: '09:14', icon: 'truck',   text: 'Truck W-105 dispatched — Egmore Zone',       status: 'info' },
  { id: 5, time: '09:40', icon: 'check',   text: 'Schedule updated for Mylapore Zone',          status: 'completed' },
  { id: 6, time: '10:02', icon: 'alert',   text: 'Risk score elevated — Perambur',             status: 'alert' },
  { id: 7, time: '10:25', icon: 'bin',     text: 'Bin placement accepted — Guindy Industrial', status: 'completed' },
];
