// ============================================
// CAT RentalEdge — Comprehensive Mock Data
// ============================================

export const sites = [
  { id: 'SITE-001', name: 'Downtown Construction', location: 'Chicago, IL', lat: 41.8781, lng: -87.6298 },
  { id: 'SITE-002', name: 'Highway Expansion', location: 'Dallas, TX', lat: 32.7767, lng: -96.7970 },
  { id: 'SITE-003', name: 'Mining Operations', location: 'Denver, CO', lat: 39.7392, lng: -104.9903 },
  { id: 'SITE-004', name: 'Harbor Renovation', location: 'Houston, TX', lat: 29.7604, lng: -95.3698 },
  { id: 'SITE-005', name: 'Bridge Construction', location: 'Phoenix, AZ', lat: 33.4484, lng: -112.0740 },
  { id: 'SITE-006', name: 'Residential Complex', location: 'Atlanta, GA', lat: 33.749, lng: -84.388 },
];

export const operators = [
  { id: 'OP-001', name: 'James Wilson', license: 'CAT-A', phone: '(555) 101-0201', certExpiry: '2027-03-15' },
  { id: 'OP-002', name: 'Maria Garcia', license: 'CAT-B', phone: '(555) 102-0302', certExpiry: '2026-11-20' },
  { id: 'OP-003', name: 'Robert Chen', license: 'CAT-A', phone: '(555) 103-0403', certExpiry: '2027-06-10' },
  { id: 'OP-004', name: 'Sarah Johnson', license: 'CAT-C', phone: '(555) 104-0504', certExpiry: '2026-09-25' },
  { id: 'OP-005', name: 'Michael Brown', license: 'CAT-A', phone: '(555) 105-0605', certExpiry: '2027-01-30' },
  { id: 'OP-006', name: 'Emily Davis', license: 'CAT-B', phone: '(555) 106-0706', certExpiry: '2027-08-12' },
  { id: 'OP-007', name: 'David Martinez', license: 'CAT-A', phone: '(555) 107-0807', certExpiry: '2026-12-05' },
  { id: 'OP-008', name: 'Lisa Anderson', license: 'CAT-C', phone: '(555) 108-0908', certExpiry: '2027-04-18' },
];

export const customers = [
  { id: 'CUST-001', name: 'BuildCorp Industries', contact: 'Tom Reynolds', phone: '(555) 201-0001' },
  { id: 'CUST-002', name: 'Metro Construction LLC', contact: 'Jane Smith', phone: '(555) 202-0002' },
  { id: 'CUST-003', name: 'Summit Mining Co.', contact: 'Mike Peters', phone: '(555) 203-0003' },
  { id: 'CUST-004', name: 'Pacific Builders Inc.', contact: 'Amy Wright', phone: '(555) 204-0004' },
  { id: 'CUST-005', name: 'Atlas Engineering', contact: 'Ray Cooper', phone: '(555) 205-0005' },
];

export const equipmentTypes = [
  'Excavator', 'Bulldozer', 'Wheel Loader', 'Dump Truck', 'Crane',
  'Backhoe Loader', 'Skid Steer', 'Motor Grader', 'Compactor', 'Telehandler'
];

export const equipment = [
  {
    id: 'CAT-320-001', type: 'Excavator', model: 'CAT 320 GC', year: 2023,
    serial: 'ZCT00320K0M01234', status: 'active', healthStatus: 'good',
    site: sites[0], operator: operators[0], customer: customers[0],
    checkIn: '2026-07-15', checkOut: '2026-08-15', rentalDays: 21,
    engineHours: 3420, fuelUsage: 285, idleHours: 142, runtime: 1680,
    utilization: 87, lastMaintenance: '2026-07-01', nextMaintenance: '2026-08-10',
    hourlyRate: 185, image: '🏗️'
  },
  {
    id: 'CAT-D6-002', type: 'Bulldozer', model: 'CAT D6 XE', year: 2024,
    serial: 'ZCT00D6XE0M05678', status: 'active', healthStatus: 'good',
    site: sites[1], operator: operators[1], customer: customers[1],
    checkIn: '2026-07-20', checkOut: '2026-08-20', rentalDays: 16,
    engineHours: 2890, fuelUsage: 410, idleHours: 95, runtime: 1420,
    utilization: 92, lastMaintenance: '2026-07-10', nextMaintenance: '2026-08-20',
    hourlyRate: 220, image: '🚜'
  },
  {
    id: 'CAT-950-003', type: 'Wheel Loader', model: 'CAT 950 GC', year: 2023,
    serial: 'ZCT00950G0M09012', status: 'overdue', healthStatus: 'warning',
    site: sites[2], operator: operators[2], customer: customers[2],
    checkIn: '2026-06-25', checkOut: '2026-07-25', rentalDays: 41,
    engineHours: 4100, fuelUsage: 520, idleHours: 310, runtime: 2100,
    utilization: 65, lastMaintenance: '2026-06-15', nextMaintenance: '2026-07-30',
    hourlyRate: 175, image: '🏗️'
  },
  {
    id: 'CAT-770-004', type: 'Dump Truck', model: 'CAT 770G', year: 2022,
    serial: 'ZCT00770G0M03456', status: 'active', healthStatus: 'good',
    site: sites[0], operator: operators[3], customer: customers[0],
    checkIn: '2026-07-28', checkOut: '2026-08-28', rentalDays: 8,
    engineHours: 5200, fuelUsage: 680, idleHours: 180, runtime: 2800,
    utilization: 78, lastMaintenance: '2026-07-20', nextMaintenance: '2026-09-01',
    hourlyRate: 290, image: '🚛'
  },
  {
    id: 'CAT-TH-005', type: 'Telehandler', model: 'CAT TH514D', year: 2024,
    serial: 'ZCTTH514D0M07890', status: 'available', healthStatus: 'good',
    site: null, operator: null, customer: null,
    checkIn: null, checkOut: null, rentalDays: 0,
    engineHours: 1200, fuelUsage: 95, idleHours: 45, runtime: 680,
    utilization: 0, lastMaintenance: '2026-07-25', nextMaintenance: '2026-09-15',
    hourlyRate: 145, image: '🏗️'
  },
  {
    id: 'CAT-CR-006', type: 'Crane', model: 'CAT CRL 1300', year: 2023,
    serial: 'ZCTCRL130M012345', status: 'maintenance', healthStatus: 'critical',
    site: sites[3], operator: null, customer: customers[3],
    checkIn: '2026-07-10', checkOut: '2026-08-10', rentalDays: 26,
    engineHours: 6800, fuelUsage: 890, idleHours: 520, runtime: 3200,
    utilization: 45, lastMaintenance: '2026-08-01', nextMaintenance: '2026-08-05',
    hourlyRate: 450, image: '🏗️'
  },
  {
    id: 'CAT-BH-007', type: 'Backhoe Loader', model: 'CAT 420 XE', year: 2024,
    serial: 'ZCT00420X0M06789', status: 'idle', healthStatus: 'good',
    site: sites[4], operator: operators[4], customer: customers[4],
    checkIn: '2026-07-18', checkOut: '2026-08-18', rentalDays: 18,
    engineHours: 1800, fuelUsage: 140, idleHours: 380, runtime: 900,
    utilization: 42, lastMaintenance: '2026-07-05', nextMaintenance: '2026-08-25',
    hourlyRate: 155, image: '🚜'
  },
  {
    id: 'CAT-SS-008', type: 'Skid Steer', model: 'CAT 272D3', year: 2023,
    serial: 'ZCT0272D30M01234', status: 'active', healthStatus: 'good',
    site: sites[5], operator: operators[5], customer: customers[1],
    checkIn: '2026-08-01', checkOut: '2026-08-31', rentalDays: 4,
    engineHours: 2100, fuelUsage: 165, idleHours: 88, runtime: 1100,
    utilization: 81, lastMaintenance: '2026-07-15', nextMaintenance: '2026-09-05',
    hourlyRate: 130, image: '🏗️'
  },
  {
    id: 'CAT-MG-009', type: 'Motor Grader', model: 'CAT 140 GC', year: 2022,
    serial: 'ZCT0140GC0M05678', status: 'active', healthStatus: 'warning',
    site: sites[1], operator: operators[6], customer: customers[1],
    checkIn: '2026-07-22', checkOut: '2026-08-22', rentalDays: 14,
    engineHours: 7200, fuelUsage: 590, idleHours: 210, runtime: 3600,
    utilization: 73, lastMaintenance: '2026-06-28', nextMaintenance: '2026-08-08',
    hourlyRate: 195, image: '🚜'
  },
  {
    id: 'CAT-CP-010', type: 'Compactor', model: 'CAT CS56B', year: 2024,
    serial: 'ZCTCS56B00M09012', status: 'available', healthStatus: 'good',
    site: null, operator: null, customer: null,
    checkIn: null, checkOut: null, rentalDays: 0,
    engineHours: 800, fuelUsage: 60, idleHours: 30, runtime: 420,
    utilization: 0, lastMaintenance: '2026-07-30', nextMaintenance: '2026-10-01',
    hourlyRate: 125, image: '🏗️'
  },
  {
    id: 'CAT-320-011', type: 'Excavator', model: 'CAT 320 GC', year: 2024,
    serial: 'ZCT00320K0M05555', status: 'active', healthStatus: 'good',
    site: sites[2], operator: operators[7], customer: customers[2],
    checkIn: '2026-07-30', checkOut: '2026-08-30', rentalDays: 6,
    engineHours: 950, fuelUsage: 78, idleHours: 35, runtime: 510,
    utilization: 90, lastMaintenance: '2026-07-20', nextMaintenance: '2026-09-10',
    hourlyRate: 185, image: '🏗️'
  },
  {
    id: 'CAT-D8-012', type: 'Bulldozer', model: 'CAT D8T', year: 2022,
    serial: 'ZCT00D8T00M06666', status: 'overdue', healthStatus: 'warning',
    site: sites[3], operator: operators[1], customer: customers[3],
    checkIn: '2026-06-15', checkOut: '2026-07-15', rentalDays: 51,
    engineHours: 8900, fuelUsage: 1120, idleHours: 450, runtime: 4200,
    utilization: 58, lastMaintenance: '2026-06-01', nextMaintenance: '2026-07-20',
    hourlyRate: 310, image: '🚜'
  },
  {
    id: 'CAT-966-013', type: 'Wheel Loader', model: 'CAT 966M XE', year: 2023,
    serial: 'ZCT0966MX0M07777', status: 'active', healthStatus: 'good',
    site: sites[4], operator: operators[3], customer: customers[4],
    checkIn: '2026-07-25', checkOut: '2026-08-25', rentalDays: 11,
    engineHours: 3300, fuelUsage: 310, idleHours: 120, runtime: 1700,
    utilization: 84, lastMaintenance: '2026-07-12', nextMaintenance: '2026-08-28',
    hourlyRate: 200, image: '🏗️'
  },
  {
    id: 'CAT-745-014', type: 'Dump Truck', model: 'CAT 745', year: 2023,
    serial: 'ZCT0074500M08888', status: 'idle', healthStatus: 'good',
    site: sites[5], operator: null, customer: customers[0],
    checkIn: '2026-07-20', checkOut: '2026-08-20', rentalDays: 16,
    engineHours: 4500, fuelUsage: 580, idleHours: 620, runtime: 2100,
    utilization: 35, lastMaintenance: '2026-07-18', nextMaintenance: '2026-09-01',
    hourlyRate: 275, image: '🚛'
  },
  {
    id: 'CAT-TL-015', type: 'Telehandler', model: 'CAT TL1055D', year: 2024,
    serial: 'ZCTTL1055D0M9999', status: 'active', healthStatus: 'good',
    site: sites[0], operator: operators[6], customer: customers[0],
    checkIn: '2026-08-02', checkOut: '2026-09-02', rentalDays: 3,
    engineHours: 650, fuelUsage: 48, idleHours: 22, runtime: 340,
    utilization: 88, lastMaintenance: '2026-07-28', nextMaintenance: '2026-09-20',
    hourlyRate: 160, image: '🏗️'
  },
  {
    id: 'CAT-320-016', type: 'Excavator', model: 'CAT 336 GC', year: 2022,
    serial: 'ZCT00336G0M01111', status: 'available', healthStatus: 'good',
    site: null, operator: null, customer: null,
    checkIn: null, checkOut: null, rentalDays: 0,
    engineHours: 5600, fuelUsage: 440, idleHours: 280, runtime: 2900,
    utilization: 0, lastMaintenance: '2026-07-22', nextMaintenance: '2026-09-15',
    hourlyRate: 210, image: '🏗️'
  },
];

// KPI Data
export const kpiData = {
  totalEquipment: equipment.length,
  activeRentals: equipment.filter(e => e.status === 'active').length,
  availableEquipment: equipment.filter(e => e.status === 'available').length,
  overdueRentals: equipment.filter(e => e.status === 'overdue').length,
  idleEquipment: equipment.filter(e => e.status === 'idle').length,
  maintenanceDue: equipment.filter(e => e.healthStatus === 'warning' || e.healthStatus === 'critical').length,
  avgUtilization: Math.round(equipment.filter(e => e.status === 'active').reduce((a, e) => a + e.utilization, 0) / Math.max(equipment.filter(e => e.status === 'active').length, 1)),
  totalRuntimeToday: '1,247',
};

// Chart Data
export const utilizationChartData = [
  { name: 'Active', value: equipment.filter(e => e.status === 'active').length, color: '#22C55E' },
  { name: 'Idle', value: equipment.filter(e => e.status === 'idle').length, color: '#6B7280' },
  { name: 'Available', value: equipment.filter(e => e.status === 'available').length, color: '#3B82F6' },
  { name: 'Overdue', value: equipment.filter(e => e.status === 'overdue').length, color: '#EF4444' },
  { name: 'Maintenance', value: equipment.filter(e => e.status === 'maintenance').length, color: '#F59E0B' },
];

export const rentalTrendsData = [
  { month: 'Jan', rentals: 28, returns: 24, revenue: 185000 },
  { month: 'Feb', rentals: 32, returns: 26, revenue: 210000 },
  { month: 'Mar', rentals: 45, returns: 35, revenue: 295000 },
  { month: 'Apr', rentals: 52, returns: 42, revenue: 340000 },
  { month: 'May', rentals: 48, returns: 45, revenue: 315000 },
  { month: 'Jun', rentals: 55, returns: 48, revenue: 365000 },
  { month: 'Jul', rentals: 62, returns: 52, revenue: 410000 },
  { month: 'Aug', rentals: 58, returns: 50, revenue: 380000 },
];

export const fuelConsumptionData = [
  { day: 'Mon', excavators: 120, bulldozers: 180, loaders: 95, trucks: 210 },
  { day: 'Tue', excavators: 135, bulldozers: 165, loaders: 110, trucks: 195 },
  { day: 'Wed', excavators: 110, bulldozers: 190, loaders: 88, trucks: 225 },
  { day: 'Thu', excavators: 145, bulldozers: 175, loaders: 102, trucks: 200 },
  { day: 'Fri', excavators: 128, bulldozers: 185, loaders: 98, trucks: 215 },
  { day: 'Sat', excavators: 95, bulldozers: 140, loaders: 72, trucks: 160 },
  { day: 'Sun', excavators: 65, bulldozers: 90, loaders: 45, trucks: 110 },
];

export const engineHoursData = equipment.filter(e => e.status !== 'available').map(e => ({
  name: e.id.split('-').slice(1).join('-'),
  hours: e.engineHours,
  idle: e.idleHours,
}));

export const downtimeData = [
  { month: 'Jan', scheduled: 48, unscheduled: 12, weather: 8 },
  { month: 'Feb', scheduled: 36, unscheduled: 18, weather: 24 },
  { month: 'Mar', scheduled: 52, unscheduled: 8, weather: 6 },
  { month: 'Apr', scheduled: 40, unscheduled: 15, weather: 12 },
  { month: 'May', scheduled: 44, unscheduled: 10, weather: 4 },
  { month: 'Jun', scheduled: 56, unscheduled: 22, weather: 2 },
  { month: 'Jul', scheduled: 38, unscheduled: 14, weather: 0 },
  { month: 'Aug', scheduled: 42, unscheduled: 16, weather: 6 },
];

export const equipTypeDistribution = [
  { name: 'Excavator', value: 4, color: '#FFCB05' },
  { name: 'Bulldozer', value: 2, color: '#3B82F6' },
  { name: 'Wheel Loader', value: 2, color: '#22C55E' },
  { name: 'Dump Truck', value: 2, color: '#EF4444' },
  { name: 'Telehandler', value: 2, color: '#8B5CF6' },
  { name: 'Crane', value: 1, color: '#06B6D4' },
  { name: 'Backhoe Loader', value: 1, color: '#F59E0B' },
  { name: 'Skid Steer', value: 1, color: '#EC4899' },
  { name: 'Motor Grader', value: 1, color: '#14B8A6' },
  { name: 'Compactor', value: 1, color: '#A855F7' },
];

// Activity Feed
export const recentActivities = [
  { id: 1, type: 'checkout', text: 'CAT 320 GC (CAT-320-001) checked out to Downtown Construction', time: '2 minutes ago', color: '#22C55E' },
  { id: 2, type: 'alert', text: 'Overdue alert: CAT 950 GC (CAT-950-003) — 16 days past return date', time: '15 minutes ago', color: '#EF4444' },
  { id: 3, type: 'maintenance', text: 'Maintenance completed on CAT CRL 1300 (CAT-CR-006) — Hydraulic system repair', time: '1 hour ago', color: '#F59E0B' },
  { id: 4, type: 'fuel', text: 'Fuel alert: CAT D8T (CAT-D8-012) — consumption 40% above average', time: '2 hours ago', color: '#EF4444' },
  { id: 5, type: 'checkin', text: 'CAT TH514D (CAT-TH-005) returned from Harbor Renovation — Condition: Good', time: '3 hours ago', color: '#3B82F6' },
  { id: 6, type: 'operator', text: 'Operator Maria Garcia assigned to CAT D8T (CAT-D8-012)', time: '4 hours ago', color: '#8B5CF6' },
  { id: 7, type: 'anomaly', text: 'Anomaly detected: CAT 745 (CAT-745-014) — No operator assigned but engine running', time: '5 hours ago', color: '#F59E0B' },
  { id: 8, type: 'checkout', text: 'CAT 272D3 (CAT-SS-008) checked out to Residential Complex', time: '6 hours ago', color: '#22C55E' },
  { id: 9, type: 'idle', text: 'Idle alert: CAT 420 XE (CAT-BH-007) — Idle for 6.3 hours continuously', time: '7 hours ago', color: '#6B7280' },
  { id: 10, type: 'forecast', text: 'Demand forecast updated — High demand for Excavators expected next week', time: '8 hours ago', color: '#06B6D4' },
];

// Alerts Data
export const alertsData = [
  { id: 'ALT-001', type: 'overdue', severity: 'critical', equipment: 'CAT-950-003', title: 'Rental Overdue — 16 Days', description: 'CAT 950 GC at Mining Operations has exceeded return date by 16 days. Customer: Summit Mining Co.', time: '15 min ago', acknowledged: false },
  { id: 'ALT-002', type: 'overdue', severity: 'critical', equipment: 'CAT-D8-012', title: 'Rental Overdue — 21 Days', description: 'CAT D8T at Harbor Renovation has exceeded return date by 21 days. Customer: Pacific Builders Inc.', time: '30 min ago', acknowledged: false },
  { id: 'ALT-003', type: 'upcoming', severity: 'warning', equipment: 'CAT-CR-006', title: 'Return Due in 5 Days', description: 'CAT CRL 1300 at Harbor Renovation — rental period ends Aug 10. Currently under maintenance.', time: '1 hour ago', acknowledged: false },
  { id: 'ALT-004', type: 'upcoming', severity: 'warning', equipment: 'CAT-320-001', title: 'Return Due in 10 Days', description: 'CAT 320 GC at Downtown Construction — rental period ends Aug 15.', time: '1 hour ago', acknowledged: true },
  { id: 'ALT-005', type: 'maintenance', severity: 'critical', equipment: 'CAT-CR-006', title: 'Critical Maintenance Required', description: 'Hydraulic system pressure anomaly detected. Immediate inspection required.', time: '2 hours ago', acknowledged: false },
  { id: 'ALT-006', type: 'maintenance', severity: 'warning', equipment: 'CAT-MG-009', title: 'Maintenance Due — 3 Days', description: 'CAT 140 GC scheduled maintenance due on Aug 8. Engine oil and filter change.', time: '3 hours ago', acknowledged: true },
  { id: 'ALT-007', type: 'idle', severity: 'warning', equipment: 'CAT-BH-007', title: 'Extended Idle — 6.3 Hours', description: 'CAT 420 XE at Bridge Construction has been idle for 6.3 hours. Utilization dropping.', time: '4 hours ago', acknowledged: false },
  { id: 'ALT-008', type: 'idle', severity: 'warning', equipment: 'CAT-745-014', title: 'Extended Idle — 10.2 Hours', description: 'CAT 745 at Residential Complex has been idle for 10.2 hours. No operator assigned.', time: '5 hours ago', acknowledged: false },
  { id: 'ALT-009', type: 'fuel', severity: 'critical', equipment: 'CAT-D8-012', title: 'Abnormal Fuel Consumption', description: 'Fuel consumption 40% above average for CAT D8T. Possible leak or misuse.', time: '2 hours ago', acknowledged: false },
  { id: 'ALT-010', type: 'no_operator', severity: 'warning', equipment: 'CAT-745-014', title: 'No Operator Assigned', description: 'CAT 745 at Residential Complex has no assigned operator. Engine activity detected.', time: '6 hours ago', acknowledged: false },
  { id: 'ALT-011', type: 'no_operator', severity: 'warning', equipment: 'CAT-CR-006', title: 'No Operator Assigned', description: 'CAT CRL 1300 at Harbor Renovation — currently in maintenance with no operator.', time: '6 hours ago', acknowledged: true },
  { id: 'ALT-012', type: 'location', severity: 'critical', equipment: 'CAT-D8-012', title: 'Wrong Location Detected', description: 'CAT D8T GPS coordinates do not match Harbor Renovation site. Equipment may be at unauthorized location.', time: '7 hours ago', acknowledged: false },
  { id: 'ALT-013', type: 'critical', severity: 'critical', equipment: 'CAT-CR-006', title: 'Engine Temperature Warning', description: 'CAT CRL 1300 engine temperature exceeds safe threshold. Immediate shutdown recommended.', time: '8 hours ago', acknowledged: false },
  { id: 'ALT-014', type: 'fuel', severity: 'warning', equipment: 'CAT-770-004', title: 'Fuel Level Low', description: 'CAT 770G fuel level at 12%. Refueling required within 2 hours of operation.', time: '9 hours ago', acknowledged: true },
];

// Anomaly Data
export const anomalyData = [
  { id: 'AN-001', type: 'long_idle', severity: 'high', equipment: 'CAT-745-014', equipName: 'CAT 745', metric: 'Idle Hours: 620h', description: 'Equipment idle 62% of rental period. Utilization at 35% — well below fleet average of 72%.', detected: '2 hours ago', recommendation: 'Consider relocating to high-demand site (Downtown Construction) or contacting customer to discuss usage optimization.' },
  { id: 'AN-002', type: 'long_idle', severity: 'medium', equipment: 'CAT-BH-007', equipName: 'CAT 420 XE', metric: 'Idle Hours: 380h', description: 'Backhoe has been continuously idle for 6.3 hours today. Total idle is 42% of engine hours.', detected: '4 hours ago', recommendation: 'Schedule check-in with operator David Martinez. Consider reassigning to Bridge Construction site which has higher demand for backhoe loaders.' },
  { id: 'AN-003', type: 'unused', severity: 'high', equipment: 'CAT-CR-006', equipName: 'CAT CRL 1300', metric: 'Downtime: 72h', description: 'Crane has been non-operational for 72 hours due to maintenance. Rental charges still accumulating.', detected: '1 day ago', recommendation: 'Expedite hydraulic system repair. Customer Pacific Builders Inc. should be notified of expected downtime and offered rental extension or credit.' },
  { id: 'AN-004', type: 'fuel_anomaly', severity: 'critical', equipment: 'CAT-D8-012', equipName: 'CAT D8T', metric: 'Fuel: +40% above avg', description: 'Fuel consumption is 1,120L vs expected 800L for this period. 40% deviation exceeds threshold.', detected: '2 hours ago', recommendation: 'Inspect for fuel leaks, check engine efficiency parameters. Review operator driving patterns. Consider engine diagnostic check.' },
  { id: 'AN-005', type: 'fuel_anomaly', severity: 'medium', equipment: 'CAT-950-003', equipName: 'CAT 950 GC', metric: 'Fuel: +18% above avg', description: 'Fuel consumption trending 18% above normal for this equipment type at Mining Operations.', detected: '6 hours ago', recommendation: 'Check tire pressure and load patterns. Mining operations terrain may contribute to higher fuel consumption.' },
  { id: 'AN-006', type: 'runtime_anomaly', severity: 'high', equipment: 'CAT-D8-012', equipName: 'CAT D8T', metric: 'Runtime vs Rental mismatch', description: 'Equipment shows 4,200 runtime hours but rental period should account for max 3,060 hours. Possible 24/7 unauthorized operation.', detected: '5 hours ago', recommendation: 'Review rental agreement terms. Contact Pacific Builders Inc. about after-hours usage. Consider implementing operational hour limits.' },
  { id: 'AN-007', type: 'operator_mismatch', severity: 'medium', equipment: 'CAT-D8-012', equipName: 'CAT D8T', metric: 'Operator: Maria Garcia', description: 'Assigned operator Maria Garcia is also assigned to CAT D6 XE (CAT-D6-002). Dual assignment detected.', detected: '3 hours ago', recommendation: 'Verify operator assignment. One equipment should have a different operator assigned. Check CAT D6 XE operation logs for gaps.' },
  { id: 'AN-008', type: 'location_mismatch', severity: 'critical', equipment: 'CAT-D8-012', equipName: 'CAT D8T', metric: 'GPS: 15.2km from site', description: 'Equipment GPS shows location 15.2km from assigned Harbor Renovation site. Unauthorized movement detected.', detected: '7 hours ago', recommendation: 'Contact customer immediately. Verify if equipment was relocated with authorization. Check for potential theft or unauthorized use. Review operator logs.' },
  { id: 'AN-009', type: 'abnormal_usage', severity: 'medium', equipment: 'CAT-950-003', equipName: 'CAT 950 GC', metric: 'Pattern: Night operation', description: 'Equipment showing 35% of runtime during 10PM-6AM hours. Unusual for Mining Operations site which has no night shift permit.', detected: '12 hours ago', recommendation: 'Verify with Summit Mining Co. if night operations are authorized. Check local permits for night construction work. Review security footage if available.' },
  { id: 'AN-010', type: 'long_idle', severity: 'low', equipment: 'CAT-950-003', equipName: 'CAT 950 GC', metric: 'Idle: 310h (24%)', description: 'Wheel loader idle time at 24% is above the 15% threshold for this equipment type.', detected: '1 day ago', recommendation: 'Normal for mining operations with intermittent loading cycles. Continue monitoring but no immediate action required.' },
];

// Demand Forecast Data
export const forecastData = [
  { month: 'Aug', excavators: 8, bulldozers: 4, loaders: 5, trucks: 6, cranes: 2, actual: true },
  { month: 'Sep', excavators: 10, bulldozers: 5, loaders: 6, trucks: 7, cranes: 3, actual: false },
  { month: 'Oct', excavators: 12, bulldozers: 6, loaders: 7, trucks: 8, cranes: 3, actual: false },
  { month: 'Nov', excavators: 9, bulldozers: 5, loaders: 5, trucks: 6, cranes: 2, actual: false },
  { month: 'Dec', excavators: 6, bulldozers: 3, loaders: 4, trucks: 4, cranes: 1, actual: false },
  { month: 'Jan', excavators: 7, bulldozers: 4, loaders: 4, trucks: 5, cranes: 2, actual: false },
];

export const siteWiseDemand = [
  { site: 'Downtown Construction', current: 3, predicted: 5, trend: 'up', confidence: 89 },
  { site: 'Highway Expansion', current: 3, predicted: 4, trend: 'up', confidence: 85 },
  { site: 'Mining Operations', current: 2, predicted: 4, trend: 'up', confidence: 78 },
  { site: 'Harbor Renovation', current: 2, predicted: 2, trend: 'stable', confidence: 92 },
  { site: 'Bridge Construction', current: 2, predicted: 3, trend: 'up', confidence: 81 },
  { site: 'Residential Complex', current: 2, predicted: 1, trend: 'down', confidence: 74 },
];

export const suggestedTransfers = [
  { from: 'Residential Complex', to: 'Downtown Construction', equipment: 'CAT 745 (Dump Truck)', reason: 'Low utilization at current site, high demand at destination', confidence: 87 },
  { from: 'Available Pool', to: 'Mining Operations', equipment: 'CAT TH514D (Telehandler)', reason: 'Forecasted demand increase for material handling equipment', confidence: 82 },
  { from: 'Bridge Construction', to: 'Highway Expansion', equipment: 'CAT 420 XE (Backhoe)', reason: 'Idle 42% at current site, urgent need at destination', confidence: 91 },
];

export const demandHeatmapData = (() => {
  const data = [];
  const types = ['Excavator', 'Bulldozer', 'Loader', 'Truck', 'Crane', 'Backhoe'];
  const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
  types.forEach((type, ti) => {
    months.forEach((month, mi) => {
      const baseVal = [8, 4, 5, 6, 2, 3][ti];
      const variance = Math.sin((mi + ti) * 0.8) * 3;
      data.push({ type, month, value: Math.max(1, Math.round(baseVal + variance)) });
    });
  });
  return data;
})();

// Rental History for Equipment Details
export const rentalHistory = [
  { id: 'RNT-001', customer: 'BuildCorp Industries', site: 'Downtown Construction', checkIn: '2026-07-15', checkOut: '2026-08-15', days: 31, status: 'active', revenue: 5735 },
  { id: 'RNT-002', customer: 'Metro Construction LLC', site: 'Highway Expansion', checkIn: '2026-05-10', checkOut: '2026-06-10', days: 31, status: 'completed', revenue: 5735 },
  { id: 'RNT-003', customer: 'Atlas Engineering', site: 'Bridge Construction', checkIn: '2026-03-01', checkOut: '2026-04-15', days: 45, status: 'completed', revenue: 8325 },
  { id: 'RNT-004', customer: 'Pacific Builders Inc.', site: 'Harbor Renovation', checkIn: '2025-12-01', checkOut: '2026-01-31', days: 61, status: 'completed', revenue: 11285 },
];

// Maintenance History
export const maintenanceHistory = [
  { id: 'MNT-001', type: 'Scheduled', description: 'Engine oil & filter change, hydraulic fluid check', date: '2026-07-01', cost: 450, technician: 'John Park', status: 'completed' },
  { id: 'MNT-002', type: 'Unscheduled', description: 'Track tension adjustment, undercarriage inspection', date: '2026-05-15', cost: 1200, technician: 'Steve Kim', status: 'completed' },
  { id: 'MNT-003', type: 'Scheduled', description: '2000-hour service: full inspection, fluids, filters', date: '2026-03-20', cost: 2800, technician: 'John Park', status: 'completed' },
  { id: 'MNT-004', type: 'Unscheduled', description: 'Hydraulic cylinder seal replacement', date: '2025-12-10', cost: 3500, technician: 'Mike Torres', status: 'completed' },
];

// Analytics Comparison Data
export const machineComparisonData = equipment.filter(e => e.status !== 'available').slice(0, 8).map(e => ({
  name: e.id.split('-').slice(1).join('-'),
  engineHours: e.engineHours,
  idleHours: e.idleHours,
  fuelUsage: e.fuelUsage,
  utilization: e.utilization,
}));

export const siteComparisonData = sites.map(s => {
  const siteEquip = equipment.filter(e => e.site && e.site.id === s.id);
  return {
    site: s.name.split(' ').slice(0, 2).join(' '),
    utilization: siteEquip.length > 0 ? Math.round(siteEquip.reduce((a, e) => a + e.utilization, 0) / siteEquip.length) : 0,
    equipment: siteEquip.length,
    avgEngineHours: siteEquip.length > 0 ? Math.round(siteEquip.reduce((a, e) => a + e.engineHours, 0) / siteEquip.length) : 0,
    avgFuel: siteEquip.length > 0 ? Math.round(siteEquip.reduce((a, e) => a + e.fuelUsage, 0) / siteEquip.length) : 0,
    downtime: Math.round(Math.random() * 40 + 10),
  };
});

// Report Templates
export const reportTemplates = [
  { id: 'daily', name: 'Daily Report', icon: '📋', description: 'Daily fleet status and activity summary' },
  { id: 'weekly', name: 'Weekly Report', icon: '📊', description: 'Weekly utilization and rental overview' },
  { id: 'monthly', name: 'Monthly Report', icon: '📈', description: 'Monthly performance and revenue analysis' },
  { id: 'rental', name: 'Rental Summary', icon: '📝', description: 'Active rentals, returns, and overdue items' },
  { id: 'utilization', name: 'Utilization Report', icon: '⚡', description: 'Equipment utilization metrics and trends' },
  { id: 'downtime', name: 'Downtime Report', icon: '⏱️', description: 'Scheduled and unscheduled downtime analysis' },
  { id: 'maintenance', name: 'Maintenance Report', icon: '🔧', description: 'Maintenance history and upcoming schedule' },
];

// Consumer Equipment Requests Data
export const consumerRequests = [
  {
    id: 'REQ-101',
    customer: customers[0],
    site: sites[0],
    equipmentType: 'Excavator',
    preferredModel: 'CAT 320 GC',
    durationDays: 14,
    requiredDate: '2026-08-10',
    urgency: 'high',
    status: 'pending',
    notes: 'Urgent earthmoving required for foundation digging.'
  },
  {
    id: 'REQ-102',
    customer: customers[1],
    site: sites[1],
    equipmentType: 'Wheel Loader',
    preferredModel: 'CAT 950 GC',
    durationDays: 30,
    requiredDate: '2026-08-12',
    urgency: 'medium',
    status: 'pending',
    notes: 'Highway gravel loading project.'
  },
  {
    id: 'REQ-103',
    customer: customers[3],
    site: sites[3],
    equipmentType: 'Dump Truck',
    preferredModel: 'CAT 745',
    durationDays: 20,
    requiredDate: '2026-08-08',
    urgency: 'critical',
    status: 'pending',
    notes: 'Hauling debris from harbor cleanup zone.'
  },
  {
    id: 'REQ-104',
    customer: customers[4],
    site: sites[4],
    equipmentType: 'Telehandler',
    preferredModel: 'CAT TH514D',
    durationDays: 7,
    requiredDate: '2026-08-15',
    urgency: 'low',
    status: 'pending',
    notes: 'Material handling for bridge scaffolding.'
  }
];

// Geofence Zones for sites
export const geofenceZones = sites.map(site => ({
  siteId: site.id,
  siteName: site.name,
  location: site.location,
  centerLat: site.lat,
  centerLng: site.lng,
  radiusMeters: 500,
  activeEquipCount: equipment.filter(e => e.site && e.site.id === site.id).length
}));

