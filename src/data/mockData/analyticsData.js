// ─── Centralized Mock Data: Analytics ────────────────────────────────────
export const dailyWasteData = [
  { day: 'Mon', wasteGenerated: 142, wasteCollected: 128, overflow: 8 },
  { day: 'Tue', wasteGenerated: 138, wasteCollected: 125, overflow: 6 },
  { day: 'Wed', wasteGenerated: 151, wasteCollected: 139, overflow: 10 },
  { day: 'Thu', wasteGenerated: 165, wasteCollected: 148, overflow: 14 },
  { day: 'Fri', wasteGenerated: 178, wasteCollected: 162, overflow: 12 },
  { day: 'Sat', wasteGenerated: 195, wasteCollected: 170, overflow: 18 },
  { day: 'Sun', wasteGenerated: 118, wasteCollected: 112, overflow: 4  },
];

export const weeklyTrend = [
  { week: 'Week 1', wasteCollected: 842, efficiency: 84.2, hotspots: 16 },
  { week: 'Week 2', wasteCollected: 876, efficiency: 85.8, hotspots: 15 },
  { week: 'Week 3', wasteCollected: 855, efficiency: 86.1, hotspots: 15 },
  { week: 'Week 4', wasteCollected: 912, efficiency: 87.4, hotspots: 14 },
];

export const zoneWasteData = [
  { zone: 'North Zone',   daily: 185, monthly: 5550, bins: 28, trucks: 4 },
  { zone: 'Central Zone', daily: 220, monthly: 6600, bins: 32, trucks: 5 },
  { zone: 'South Zone',   daily: 198, monthly: 5940, bins: 35, trucks: 5 },
  { zone: 'East Zone',    daily: 112, monthly: 3360, bins: 18, trucks: 3 },
  { zone: 'West Zone',    daily: 167, monthly: 5010, bins: 22, trucks: 4 },
];

export const hotspotDistribution = [
  { name: 'High Risk',   value: 5,  color: '#ef4444' },
  { name: 'Medium Risk', value: 5,  color: '#f59e0b' },
  { name: 'Low Risk',    value: 4,  color: '#22c55e' },
];

export const collectionEfficiencyData = [
  { month: 'Mar', efficiency: 80.1, target: 85 },
  { month: 'Apr', efficiency: 82.3, target: 85 },
  { month: 'May', efficiency: 81.7, target: 85 },
  { month: 'Jun', efficiency: 83.9, target: 85 },
  { month: 'Jul', efficiency: 85.2, target: 85 },
  { month: 'Aug', efficiency: 87.4, target: 85 },
];

export const binUtilizationData = [
  { range: '0–25%',  count: 8  },
  { range: '26–50%', count: 22 },
  { range: '51–75%', count: 35 },
  { range: '76–90%', count: 24 },
  { range: '91–100%',count: 5  },
];

export const truckUtilizationData = [
  { truck: 'W-101', utilization: 78, trips: 3, status: 'completed'  },
  { truck: 'W-102', utilization: 78, trips: 2, status: 'in-progress'},
  { truck: 'W-103', utilization: 80, trips: 2, status: 'in-progress'},
  { truck: 'W-104', utilization: 71, trips: 2, status: 'in-progress'},
  { truck: 'W-105', utilization: 30, trips: 1, status: 'scheduled'  },
  { truck: 'W-106', utilization: 69, trips: 3, status: 'in-progress'},
  { truck: 'W-107', utilization: 0,  trips: 0, status: 'maintenance'},
  { truck: 'W-108', utilization: 43, trips: 1, status: 'scheduled'  },
];

export const monthlyTrend = [
  { month: 'Jan', waste: 7200, hotspots: 18, efficiency: 79 },
  { month: 'Feb', waste: 6800, hotspots: 17, efficiency: 80 },
  { month: 'Mar', waste: 7400, hotspots: 19, efficiency: 80 },
  { month: 'Apr', waste: 7100, hotspots: 16, efficiency: 82 },
  { month: 'May', waste: 7800, hotspots: 17, efficiency: 82 },
  { month: 'Jun', waste: 8100, hotspots: 15, efficiency: 84 },
  { month: 'Jul', waste: 7900, hotspots: 15, efficiency: 85 },
  { month: 'Aug', waste: 6700, hotspots: 14, efficiency: 87 },
];
