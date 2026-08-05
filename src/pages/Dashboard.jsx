import {
  PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  Truck, Activity, CheckCircle, AlertTriangle, Clock, Wrench,
  Gauge, Zap, TrendingUp, TrendingDown
} from 'lucide-react';
import {
  kpiData, utilizationChartData, rentalTrendsData, fuelConsumptionData,
  engineHoursData, downtimeData, equipTypeDistribution, recentActivities
} from '../data/mockData';

const kpiCards = [
  { label: 'Total Equipment', value: kpiData.totalEquipment, icon: Truck, trend: '+2', trendDir: 'up', accent: '#FFCB05', bg: 'rgba(255,203,5,0.12)' },
  { label: 'Active Rentals', value: kpiData.activeRentals, icon: Activity, trend: '+3', trendDir: 'up', accent: '#22C55E', bg: 'rgba(34,197,94,0.12)' },
  { label: 'Available Equipment', value: kpiData.availableEquipment, icon: CheckCircle, trend: '-1', trendDir: 'down', accent: '#3B82F6', bg: 'rgba(59,130,246,0.12)' },
  { label: 'Overdue Rentals', value: kpiData.overdueRentals, icon: AlertTriangle, trend: '+1', trendDir: 'up', accent: '#EF4444', bg: 'rgba(239,68,68,0.12)' },
  { label: 'Idle Equipment', value: kpiData.idleEquipment, icon: Clock, trend: '0', trendDir: 'up', accent: '#6B7280', bg: 'rgba(107,114,128,0.12)' },
  { label: 'Maintenance Due', value: kpiData.maintenanceDue, icon: Wrench, trend: '+1', trendDir: 'up', accent: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
  { label: 'Avg Utilization', value: `${kpiData.avgUtilization}%`, icon: Gauge, trend: '+5%', trendDir: 'up', accent: '#8B5CF6', bg: 'rgba(139,92,246,0.12)' },
  { label: 'Runtime Today', value: kpiData.totalRuntimeToday, icon: Zap, trend: '+12%', trendDir: 'up', accent: '#06B6D4', bg: 'rgba(6,182,212,0.12)' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div className="label">{label}</div>
      {payload.map((entry, i) => (
        <div key={i} className="item" style={{ color: entry.color }}>
          {entry.name}: {entry.value}
        </div>
      ))}
    </div>
  );
};

export default function Dashboard() {
  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Dashboard Overview</h1>
          <p>Real-time fleet monitoring and rental operations summary</p>
        </div>
        <div className="page-header-actions">
          <select className="filter-select">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
            <option>This Year</option>
          </select>
          <button className="btn btn-primary">
            <Zap size={16} /> Live View
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpiCards.map((kpi, i) => (
          <div key={i} className="kpi-card" style={{ '--kpi-accent': kpi.accent, '--kpi-bg': kpi.bg }}>
            <div className="kpi-card-top">
              <div className="kpi-icon">
                <kpi.icon size={20} />
              </div>
              <div className={`kpi-trend ${kpi.trendDir}`}>
                {kpi.trendDir === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {kpi.trend}
              </div>
            </div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-label">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="chart-grid">
        {/* Equipment Utilization - Donut */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Equipment Utilization</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={utilizationChartData}
                cx="50%" cy="50%"
                innerRadius={70} outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {utilizationChartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                formatter={(value) => <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Rental Trends - Area */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Rental Trends</span>
            <select className="chart-period-select">
              <option>2026</option>
              <option>2025</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={rentalTrendsData}>
              <defs>
                <linearGradient id="rentalGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFCB05" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#FFCB05" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="returnGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area type="monotone" dataKey="rentals" stroke="#FFCB05" fill="url(#rentalGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="returns" stroke="#3B82F6" fill="url(#returnGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Fuel Consumption - Stacked Bar */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Fuel Consumption (Liters)</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={fuelConsumptionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="excavators" fill="#FFCB05" radius={[2, 2, 0, 0]} />
              <Bar dataKey="bulldozers" fill="#3B82F6" radius={[2, 2, 0, 0]} />
              <Bar dataKey="loaders" fill="#22C55E" radius={[2, 2, 0, 0]} />
              <Bar dataKey="trucks" fill="#EF4444" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Engine Hours - Horizontal Bar */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Engine Hours by Machine</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={engineHoursData.slice(0, 8)} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis type="number" stroke="var(--text-muted)" fontSize={12} />
              <YAxis type="category" dataKey="name" stroke="var(--text-muted)" fontSize={11} width={70} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="hours" fill="#FFCB05" name="Total Hours" radius={[0, 4, 4, 0]} />
              <Bar dataKey="idle" fill="#6B7280" name="Idle Hours" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Downtime - Stacked Bar */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Downtime Summary (Hours)</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={downtimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="scheduled" stackId="a" fill="#3B82F6" name="Scheduled" />
              <Bar dataKey="unscheduled" stackId="a" fill="#EF4444" name="Unscheduled" />
              <Bar dataKey="weather" stackId="a" fill="#F59E0B" name="Weather" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Equipment Type Distribution - Pie */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Equipment Type Distribution</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={equipTypeDistribution}
                cx="50%" cy="50%"
                outerRadius={90}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
                labelLine={false}
              >
                {equipTypeDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div className="activity-feed">
        <div className="card-header">
          <span className="card-title">Recent Activity</span>
          <button className="btn btn-ghost btn-sm">View All</button>
        </div>
        {recentActivities.map(activity => (
          <div key={activity.id} className="activity-item">
            <div className="activity-dot" style={{ background: activity.color }} />
            <div>
              <div className="activity-text">{activity.text}</div>
              <div className="activity-time">{activity.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
