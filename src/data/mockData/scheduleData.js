// ─── Centralized Mock Data: Collection Schedule ────────────────────────────
// Base date: 2026-08-24 (Monday)
const BASE = new Date('2026-08-24');
const d = (offset, h, m = 0) => {
  const dt = new Date(BASE);
  dt.setDate(dt.getDate() + offset);
  dt.setHours(h, m, 0, 0);
  return dt.toISOString();
};

export const scheduleEvents = [
  // Monday (day 0)
  { id: 'SC-001', zone: 'North Zone',   area: 'Anna Nagar West',     truckId: 'W-102', driver: 'Murugan S.',    start: d(0,6,0),  end: d(0,8,30),  priority: 'high',   status: 'completed', wasteLevel: 87, frequency: 'Daily' },
  { id: 'SC-002', zone: 'Central Zone', area: 'T. Nagar Bus Terminus',truckId: 'W-104', driver: 'Arjun Pillai', start: d(0,6,30), end: d(0,8,0),   priority: 'high',   status: 'completed', wasteLevel: 91, frequency: 'Twice Daily' },
  { id: 'SC-003', zone: 'West Zone',    area: 'Koyambedu Market',    truckId: 'W-106', driver: 'Priya Devi',   start: d(0,4,0),  end: d(0,7,0),   priority: 'high',   status: 'completed', wasteLevel: 95, frequency: '3x Daily' },
  { id: 'SC-004', zone: 'South Zone',   area: 'Adyar Zone',          truckId: 'W-101', driver: 'Rajan Kumar',  start: d(0,7,0),  end: d(0,9,30),  priority: 'medium', status: 'completed', wasteLevel: 72, frequency: 'Daily' },
  { id: 'SC-005', zone: 'South Zone',   area: 'Velachery Main Road', truckId: 'W-103', driver: 'Suresh Babu',  start: d(0,8,0),  end: d(0,10,30), priority: 'high',   status: 'in-progress', wasteLevel: 78, frequency: 'Daily' },
  { id: 'SC-006', zone: 'Central Zone', area: 'Sowcarpet',           truckId: 'W-108', driver: 'Anand V.',     start: d(0,9,0),  end: d(0,11,0),  priority: 'medium', status: 'scheduled', wasteLevel: 69, frequency: 'Daily'  },
  { id: 'SC-007', zone: 'North Zone',   area: 'Perambur',            truckId: 'W-102', driver: 'Murugan S.',   start: d(0,11,0), end: d(0,13,0),  priority: 'high',   status: 'scheduled', wasteLevel: 84, frequency: 'Daily'  },
  { id: 'SC-008', zone: 'West Zone',    area: 'Koyambedu Market (2nd)',truckId:'W-106', driver: 'Priya Devi',  start: d(0,12,0), end: d(0,14,0),  priority: 'high',   status: 'scheduled', wasteLevel: 80, frequency: '3x Daily' },
  { id: 'SC-009', zone: 'East Zone',    area: 'Perungudi IT Corridor',truckId: 'W-105', driver: 'Karthik Raj', start: d(0,14,0), end: d(0,16,0),  priority: 'low',    status: 'scheduled', wasteLevel: 33, frequency: 'Alt Day' },
  { id: 'SC-010', zone: 'Central Zone', area: 'Mylapore',            truckId: 'W-104', driver: 'Arjun Pillai', start: d(0,14,30),end: d(0,16,30), priority: 'medium', status: 'delayed',   wasteLevel: 65, frequency: 'Daily'  },
  { id: 'SC-011', zone: 'West Zone',    area: 'Koyambedu Market (3rd)',truckId:'W-106', driver: 'Priya Devi',  start: d(0,17,0), end: d(0,19,0),  priority: 'high',   status: 'scheduled', wasteLevel: 88, frequency: '3x Daily' },
  { id: 'SC-012', zone: 'Central Zone', area: 'Nungambakkam',        truckId: 'W-108', driver: 'Anand V.',     start: d(0,15,0), end: d(0,17,0),  priority: 'low',    status: 'scheduled', wasteLevel: 41, frequency: 'Daily'  },

  // Tuesday (day 1)
  { id: 'SC-013', zone: 'South Zone',   area: 'Tambaram East',       truckId: 'W-103', driver: 'Suresh Babu',  start: d(1,6,0),  end: d(1,9,0),   priority: 'medium', status: 'scheduled', wasteLevel: 58, frequency: 'Alt Day' },
  { id: 'SC-014', zone: 'North Zone',   area: 'Anna Nagar',          truckId: 'W-102', driver: 'Murugan S.',   start: d(1,6,0),  end: d(1,8,30),  priority: 'high',   status: 'scheduled', wasteLevel: 81, frequency: 'Daily'  },
  { id: 'SC-015', zone: 'Central Zone', area: 'T. Nagar',            truckId: 'W-104', driver: 'Arjun Pillai', start: d(1,7,0),  end: d(1,9,0),   priority: 'high',   status: 'scheduled', wasteLevel: 74, frequency: 'Twice Daily' },
  { id: 'SC-016', zone: 'South Zone',   area: 'Guindy Industrial',   truckId: 'W-101', driver: 'Rajan Kumar',  start: d(1,8,0),  end: d(1,10,30), priority: 'medium', status: 'scheduled', wasteLevel: 63, frequency: 'Twice Daily' },
  { id: 'SC-017', zone: 'East Zone',    area: 'Sholinganallur',      truckId: 'W-105', driver: 'Karthik Raj',  start: d(1,9,0),  end: d(1,11,0),  priority: 'low',    status: 'scheduled', wasteLevel: 28, frequency: 'Alt Day' },
  { id: 'SC-018', zone: 'West Zone',    area: 'Koyambedu Market',    truckId: 'W-106', driver: 'Priya Devi',   start: d(1,4,30), end: d(1,7,30),  priority: 'high',   status: 'scheduled', wasteLevel: 90, frequency: '3x Daily' },

  // Wednesday (day 2)
  { id: 'SC-019', zone: 'North Zone',   area: 'Perambur',            truckId: 'W-102', driver: 'Murugan S.',   start: d(2,6,0),  end: d(2,8,30),  priority: 'high',   status: 'scheduled', wasteLevel: 83, frequency: 'Daily'  },
  { id: 'SC-020', zone: 'South Zone',   area: 'Kotturpuram',         truckId: 'W-103', driver: 'Suresh Babu',  start: d(2,7,30), end: d(2,9,30),  priority: 'high',   status: 'scheduled', wasteLevel: 76, frequency: 'Daily'  },
  { id: 'SC-021', zone: 'Central Zone', area: 'Sowcarpet',           truckId: 'W-108', driver: 'Anand V.',     start: d(2,9,0),  end: d(2,11,0),  priority: 'medium', status: 'scheduled', wasteLevel: 64, frequency: 'Daily'  },
  { id: 'SC-022', zone: 'South Zone',   area: 'Adyar Beach Rd',      truckId: 'W-101', driver: 'Rajan Kumar',  start: d(2,11,0), end: d(2,13,0),  priority: 'medium', status: 'scheduled', wasteLevel: 55, frequency: 'Daily'  },

  // Thursday (day 3)
  { id: 'SC-023', zone: 'North Zone',   area: 'Anna Nagar West',     truckId: 'W-102', driver: 'Murugan S.',   start: d(3,6,0),  end: d(3,8,30),  priority: 'high',   status: 'scheduled', wasteLevel: 88, frequency: 'Daily'  },
  { id: 'SC-024', zone: 'Central Zone', area: 'T. Nagar Bus Terminus',truckId: 'W-104', driver: 'Arjun Pillai', start: d(3,6,30), end: d(3,8,30),  priority: 'high',   status: 'scheduled', wasteLevel: 94, frequency: 'Twice Daily' },
  { id: 'SC-025', zone: 'East Zone',    area: 'Perungudi IT',        truckId: 'W-105', driver: 'Karthik Raj',  start: d(3,14,0), end: d(3,16,0),  priority: 'low',    status: 'scheduled', wasteLevel: 30, frequency: 'Alt Day' },
  { id: 'SC-026', zone: 'West Zone',    area: 'Koyambedu Market',    truckId: 'W-106', driver: 'Priya Devi',   start: d(3,4,0),  end: d(3,7,0),   priority: 'high',   status: 'scheduled', wasteLevel: 93, frequency: '3x Daily' },

  // Friday (day 4)
  { id: 'SC-027', zone: 'South Zone',   area: 'Velachery',           truckId: 'W-103', driver: 'Suresh Babu',  start: d(4,7,0),  end: d(4,10,0),  priority: 'high',   status: 'scheduled', wasteLevel: 80, frequency: 'Daily'  },
  { id: 'SC-028', zone: 'South Zone',   area: 'Tambaram East',       truckId: 'W-101', driver: 'Rajan Kumar',  start: d(4,8,0),  end: d(4,11,0),  priority: 'medium', status: 'scheduled', wasteLevel: 61, frequency: 'Alt Day' },
  { id: 'SC-029', zone: 'Central Zone', area: 'Mylapore Temple',     truckId: 'W-104', driver: 'Arjun Pillai', start: d(4,6,0),  end: d(4,8,0),   priority: 'medium', status: 'scheduled', wasteLevel: 52, frequency: 'Daily'  },
  { id: 'SC-030', zone: 'North Zone',   area: 'Perambur',            truckId: 'W-102', driver: 'Murugan S.',   start: d(4,6,30), end: d(4,9,0),   priority: 'high',   status: 'scheduled', wasteLevel: 85, frequency: 'Daily'  },

  // Saturday (day 5)
  { id: 'SC-031', zone: 'North Zone',   area: 'Anna Nagar',          truckId: 'W-102', driver: 'Murugan S.',   start: d(5,6,0),  end: d(5,9,0),   priority: 'high',   status: 'scheduled', wasteLevel: 90, frequency: 'Daily'  },
  { id: 'SC-032', zone: 'West Zone',    area: 'Koyambedu Market',    truckId: 'W-106', driver: 'Priya Devi',   start: d(5,4,0),  end: d(5,7,0),   priority: 'high',   status: 'scheduled', wasteLevel: 97, frequency: '3x Daily' },
  { id: 'SC-033', zone: 'South Zone',   area: 'Adyar Beach Rd',      truckId: 'W-101', driver: 'Rajan Kumar',  start: d(5,10,0), end: d(5,12,0),  priority: 'medium', status: 'scheduled', wasteLevel: 72, frequency: 'Weekend' },

  // Sunday (day 6)
  { id: 'SC-034', zone: 'Central Zone', area: 'T. Nagar',            truckId: 'W-104', driver: 'Arjun Pillai', start: d(6,7,0),  end: d(6,10,0),  priority: 'high',   status: 'scheduled', wasteLevel: 78, frequency: 'Daily'  },
  { id: 'SC-035', zone: 'South Zone',   area: 'Velachery',           truckId: 'W-103', driver: 'Suresh Babu',  start: d(6,9,0),  end: d(6,12,0),  priority: 'medium', status: 'scheduled', wasteLevel: 65, frequency: 'Daily'  },
];

export const adaptiveRecommendations = [
  { zone: 'North Zone',   area: 'Anna Nagar West',    recommendation: 'Increase from once to twice daily (risk score 91)', priority: 'high'   },
  { zone: 'West Zone',    area: 'Koyambedu Market',   recommendation: 'Add 4 AM early-morning collection for market opening', priority: 'high'   },
  { zone: 'Central Zone', area: 'T. Nagar Bus Terminus', recommendation: 'Add evening peak-hour collection at 18:00', priority: 'high'   },
  { zone: 'South Zone',   area: 'Tambaram East',      recommendation: 'Upgrade from alternate-day to daily collection', priority: 'medium' },
  { zone: 'Central Zone', area: 'Mylapore Temple',    recommendation: 'Temporary daily collection during Panguni Uthiram (Sep 1–7)', priority: 'medium' },
];
