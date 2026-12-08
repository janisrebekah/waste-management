// ─── Centralized Mock Data: Waste Data Records ────────────────────────────
const zones = ['North Zone', 'Central Zone', 'South Zone', 'East Zone', 'West Zone'];
const statuses = ['Collected', 'Pending', 'Delayed', 'In Progress'];
const risks = ['high', 'medium', 'low'];

const areaByZone = {
  'North Zone':   ['Anna Nagar West', 'Anna Nagar East', 'Perambur', 'Kolathur', 'Villivakkam'],
  'Central Zone': ['T. Nagar', 'Nungambakkam', 'Mylapore', 'Sowcarpet', 'Kodambakkam'],
  'South Zone':   ['Velachery', 'Adyar', 'Guindy', 'Kotturpuram', 'Tambaram East', 'Sholinganallur'],
  'East Zone':    ['Perungudi IT', 'Thoraipakkam', 'OMR', 'Navalur'],
  'West Zone':    ['Koyambedu', 'Ramapuram', 'Valasaravakkam', 'Porur'],
};

// Generate stable 80 records
const generateRecords = () => {
  const records = [];
  const baseDate = new Date('2026-08-01');
  let counter = 1;
  for (let i = 0; i < 80; i++) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() + (i % 24));
    const zone = zones[i % zones.length];
    const areas = areaByZone[zone];
    const area = areas[i % areas.length];
    const qty = parseFloat((1.0 + (i * 0.37 % 7.2)).toFixed(1));
    const statusIdx = i % 10 === 0 ? 2 : (i % 5 === 0 ? 1 : (i % 7 === 0 ? 3 : 0));
    const riskIdx = qty > 5 ? 0 : (qty > 2.5 ? 1 : 2);
    records.push({
      id: `WD-${String(counter++).padStart(4, '0')}`,
      date: date.toISOString().split('T')[0],
      zone,
      area,
      wasteQty: qty,
      binId: `B-${100 + (i % 20)}`,
      status: statuses[statusIdx],
      riskLevel: risks[riskIdx],
    });
  }
  return records;
};

export const wasteRecords = generateRecords();
