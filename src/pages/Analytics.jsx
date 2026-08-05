import { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { Clock, Fuel, Activity, Gauge, Calendar, Zap, TrendingUp } from 'lucide-react';
import { machineComparisonData, siteComparisonData, equipment, downtimeData } from '../data/mockData';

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

export default function Analytics() {
  const [period, setPeriod] = useState('30d');

  const activeEquip = equipment.filter(e => e.status !== 'available');
  const totalEngineHours = activeEquip.reduce((a, e) => a + e.engineHours, 0);
  const totalIdleHours = activeEquip.reduce((a, e) => a + e.idleHours, 0);
  const totalFuel = activeEquip.reduce((a, e) => a + e.fuelUsage, 0);
  const totalDowntime = downtimeData.reduce((a, d) => a + d.scheduled + d.unscheduled, 0);
  const avgUtilization = Math.round(activeEquip.reduce((a, e) => a + e.utilization, 0) / activeEquip.length);
  const totalRentalDays = activeEquip.reduce((a, e) => a + e.rentalDays, 0);
  const avgUsage = Math.round(totalEngineHours / activeEquip.length);

  const metrics = [
    { label: 'Engine Hours', value: totalEngineHours.toLocaleString(), icon: Clock, color: '#FFCB05' },
    { label: 'Idle Hours', value: totalIdleHours.toLocaleString(), icon: Clock, color: '#6B7280' },
    { label: 'Fuel Usage', value: `${totalFuel.toLocaleString()}L`, icon: Fuel, color: '#EF4444' },
    { label: 'Downtime', value: `${totalDowntime}h`, icon: Activity, color: '#F59E0B' },
    { label: 'Utilization', value: `${avgUtilization}%`, icon: Gauge, color: '#22C55E' },
    { label: 'Rental Days', value: totalRentalDays, icon: Calendar, color: '#3B82F6' },
    { label: 'Avg Usage', value: `${avgUsage}h`, icon: Zap, color: '#8B5CF6' },
  ];

  const utilizationByMachine = activeEquip.map(e => ({
    name: e.id.split('-').slice(1).join('-'),
    utilization: e.utilization,
    fill: e.utilization >= 80 ? '#22C55E' : e.utilization >= 50 ? '#F59E0B' : '#EF4444',
  }));

  const fuelTrend = [
    { week: 'W27', usage: 2800 }, { week: 'W28', usage: 3100 },
    { week: 'W29', usage: 2950 }, { week: 'W30', usage: 3200 },
    { week: 'W31', usage: 3050 }, { week: 'W32', usage: 2900 },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Usage Analytics</h1>
          <p>Deep dive into equipment performance and usage patterns</p>
        </div>
        <div className="page-header-actions">
          <div className="tabs" style={{ margin: 0 }}>
            {['7d', '30d', '90d', '1y'].map(p => (
              <button key={p} className={`tab ${period === p ? 'active' : ''}`} onClick={() => setPeriod(p)}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Metric Summary */}
      <div className="metric-row">
        {metrics.map((m, i) => (
          <div key={i} className="metric-card">
            <m.icon size={20} style={{ color: m.color, marginBottom: '4px' }} />
            <div className="metric-value">{m.value}</div>
            <div className="metric-label">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="chart-grid">
        {/* Engine Hours & Idle Hours by Machine */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Engine Hours vs Idle Hours</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={machineComparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} />
              <YAxis stroke="var(--text-muted)" fontSize={11} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="engineHours" fill="#FFCB05" name="Engine Hours" radius={[4, 4, 0, 0]} />
              <Bar dataKey="idleHours" fill="#6B7280" name="Idle Hours" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Fuel Usage Trend */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Fuel Usage Trend (Liters)</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={fuelTrend}>
              <defs>
                <linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="week" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="usage" stroke="#EF4444" strokeWidth={3} dot={{ r: 5, fill: '#EF4444' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Downtime Analysis */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Downtime Analysis</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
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

        {/* Utilization by Machine */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Utilization % by Machine</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={utilizationByMachine} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis type="number" domain={[0, 100]} stroke="var(--text-muted)" fontSize={12} />
              <YAxis type="category" dataKey="name" stroke="var(--text-muted)" fontSize={11} width={70} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="utilization" name="Utilization %" radius={[0, 4, 4, 0]}>
                {utilizationByMachine.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Machine Comparison */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Machine Comparison — Fuel Usage</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={machineComparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} />
              <YAxis stroke="var(--text-muted)" fontSize={11} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="fuelUsage" fill="#EF4444" name="Fuel (L)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Site Comparison — Radar */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Site Comparison</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={siteComparisonData}>
              <PolarGrid stroke="var(--border-color)" />
              <PolarAngleAxis dataKey="site" tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
              <PolarRadiusAxis tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
              <Radar name="Utilization" dataKey="utilization" stroke="#FFCB05" fill="#FFCB05" fillOpacity={0.2} />
              <Radar name="Equipment" dataKey="equipment" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.2} />
              <Legend />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
