import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { Download, FileText, Calendar, Printer } from 'lucide-react';
import { reportTemplates, equipment, kpiData } from '../data/mockData';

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

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState('daily');
  const [dateFrom, setDateFrom] = useState('2026-08-01');
  const [dateTo, setDateTo] = useState('2026-08-05');

  const activeEquip = equipment.filter(e => e.status !== 'available');

  const reportContent = {
    daily: {
      title: 'Daily Fleet Status Report',
      subtitle: 'August 5, 2026',
      sections: [
        { title: 'Fleet Summary', data: [
          { label: 'Total Equipment', value: kpiData.totalEquipment },
          { label: 'Active Rentals', value: kpiData.activeRentals },
          { label: 'Available', value: kpiData.availableEquipment },
          { label: 'Overdue Returns', value: kpiData.overdueRentals },
          { label: 'In Maintenance', value: 1 },
          { label: 'Idle Equipment', value: kpiData.idleEquipment },
        ]},
      ]
    },
    weekly: {
      title: 'Weekly Performance Report',
      subtitle: 'July 28 – August 3, 2026',
      sections: [
        { title: 'Weekly Metrics', data: [
          { label: 'New Rentals', value: 5 },
          { label: 'Completed Returns', value: 3 },
          { label: 'Avg Utilization', value: `${kpiData.avgUtilization}%` },
          { label: 'Total Revenue', value: '$48,250' },
          { label: 'Alerts Generated', value: 14 },
          { label: 'Anomalies Detected', value: 10 },
        ]},
      ]
    },
    monthly: {
      title: 'Monthly Performance Analysis',
      subtitle: 'July 2026',
      sections: [
        { title: 'Monthly Overview', data: [
          { label: 'Total Rentals', value: 62 },
          { label: 'Revenue', value: '$410,000' },
          { label: 'Avg Rental Duration', value: '18 days' },
          { label: 'Fleet Utilization', value: '78%' },
          { label: 'Maintenance Costs', value: '$12,400' },
          { label: 'Customer Satisfaction', value: '4.6/5' },
        ]},
      ]
    },
    rental: {
      title: 'Rental Summary Report',
      subtitle: 'Active & Recent Rentals',
      sections: [
        { title: 'Active Rentals', data: [
          { label: 'Currently Rented', value: kpiData.activeRentals },
          { label: 'Overdue', value: kpiData.overdueRentals },
          { label: 'Due Within 7 Days', value: 2 },
          { label: 'Avg Rental Period', value: '22 days' },
          { label: 'Occupancy Rate', value: '75%' },
          { label: 'Revenue This Month', value: '$380,000' },
        ]},
      ]
    },
    utilization: {
      title: 'Equipment Utilization Report',
      subtitle: 'All Equipment Analysis',
      sections: [
        { title: 'Utilization Breakdown', data: [
          { label: 'Fleet Avg Utilization', value: `${kpiData.avgUtilization}%` },
          { label: 'Highest Utilization', value: 'CAT D6 XE (92%)' },
          { label: 'Lowest Utilization', value: 'CAT 745 (35%)' },
          { label: 'Above 80%', value: `${equipment.filter(e => e.utilization >= 80).length} machines` },
          { label: 'Below 50%', value: `${equipment.filter(e => e.utilization > 0 && e.utilization < 50).length} machines` },
          { label: 'Total Engine Hours', value: activeEquip.reduce((a, e) => a + e.engineHours, 0).toLocaleString() },
        ]},
      ]
    },
    downtime: {
      title: 'Downtime Analysis Report',
      subtitle: 'Scheduled & Unscheduled Downtime',
      sections: [
        { title: 'Downtime Summary', data: [
          { label: 'Total Downtime', value: '406 hours' },
          { label: 'Scheduled', value: '356 hours (87.7%)' },
          { label: 'Unscheduled', value: '115 hours (28.3%)' },
          { label: 'Weather-Related', value: '62 hours' },
          { label: 'Most Downtime', value: 'CAT CRL 1300' },
          { label: 'Avg Recovery Time', value: '4.2 hours' },
        ]},
      ]
    },
    maintenance: {
      title: 'Maintenance Report',
      subtitle: 'Service History & Schedule',
      sections: [
        { title: 'Maintenance Overview', data: [
          { label: 'Completed This Month', value: 8 },
          { label: 'Upcoming (7 days)', value: 3 },
          { label: 'Overdue', value: 1 },
          { label: 'Total Cost (Month)', value: '$12,400' },
          { label: 'Avg Cost Per Service', value: '$1,550' },
          { label: 'Parts Replaced', value: 24 },
        ]},
      ]
    },
  };

  const currentReport = reportContent[selectedReport];

  const utilizationData = [
    { name: '>80%', value: equipment.filter(e => e.utilization >= 80).length, color: '#22C55E' },
    { name: '50-80%', value: equipment.filter(e => e.utilization >= 50 && e.utilization < 80).length, color: '#F59E0B' },
    { name: '<50%', value: equipment.filter(e => e.utilization > 0 && e.utilization < 50).length, color: '#EF4444' },
    { name: 'Unused', value: equipment.filter(e => e.utilization === 0).length, color: '#6B7280' },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Reports</h1>
          <p>Generate and export comprehensive fleet reports</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-secondary">
            <Printer size={16} /> Print
          </button>
          <button className="btn btn-secondary" onClick={() => alert('Excel export simulated! In production, this generates a .xlsx file.')}>
            <Download size={16} /> Export Excel
          </button>
          <button className="btn btn-primary" onClick={() => alert('PDF export simulated! In production, this generates a PDF report.')}>
            <Download size={16} /> Export PDF
          </button>
        </div>
      </div>

      {/* Report Type Selection */}
      <div className="report-type-grid">
        {reportTemplates.map(rt => (
          <div
            key={rt.id}
            className={`report-type-card ${selectedReport === rt.id ? 'selected' : ''}`}
            onClick={() => setSelectedReport(rt.id)}
          >
            <div className="report-icon">{rt.icon}</div>
            <div className="report-label">{rt.name}</div>
          </div>
        ))}
      </div>

      {/* Date Range */}
      <div className="card" style={{ marginBottom: 'var(--space-xl)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'center', flexWrap: 'wrap' }}>
          <Calendar size={20} style={{ color: 'var(--text-muted)' }} />
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">From</label>
            <input className="form-input" type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">To</label>
            <input className="form-input" type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} />
          </div>
          <button className="btn btn-primary" style={{ alignSelf: 'flex-end' }}>Generate Report</button>
        </div>
      </div>

      {/* Report Preview */}
      <div className="report-preview">
        {/* Report Header */}
        <div style={{ borderBottom: '2px solid var(--cat-yellow)', paddingBottom: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-sm)' }}>
            <div style={{
              width: 36, height: 36, background: 'var(--cat-yellow)', borderRadius: 'var(--radius-md)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800,
              fontSize: 'var(--font-md)', color: 'var(--cat-black)'
            }}>C</div>
            <div>
              <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                CAT RentalEdge Report
              </div>
            </div>
          </div>
          <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, color: 'var(--text-primary)' }}>
            {currentReport.title}
          </h2>
          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
            {currentReport.subtitle} • Generated: August 5, 2026 14:00
          </p>
        </div>

        {/* Report Data */}
        <div className="detail-grid" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div>
            <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600, marginBottom: 'var(--space-md)', color: 'var(--text-primary)' }}>
              {currentReport.sections[0].title}
            </h3>
            {currentReport.sections[0].data.map((item, i) => (
              <div key={i} className="detail-row">
                <span className="detail-label">{item.label}</span>
                <span className="detail-value">{item.value}</span>
              </div>
            ))}
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600, marginBottom: 'var(--space-md)', color: 'var(--text-primary)' }}>
              Utilization Distribution
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={utilizationData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {utilizationData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Equipment Table in Report */}
        <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600, marginBottom: 'var(--space-md)', color: 'var(--text-primary)' }}>
          Equipment Status Overview
        </h3>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Equipment ID</th>
                <th>Model</th>
                <th>Status</th>
                <th>Site</th>
                <th>Engine Hours</th>
                <th>Utilization</th>
              </tr>
            </thead>
            <tbody>
              {equipment.slice(0, 8).map(eq => (
                <tr key={eq.id}>
                  <td style={{ fontWeight: 600 }}>{eq.id}</td>
                  <td>{eq.model}</td>
                  <td>
                    <span className={`status-badge ${eq.status}`}>
                      {eq.status.charAt(0).toUpperCase() + eq.status.slice(1)}
                    </span>
                  </td>
                  <td>{eq.site?.name || '—'}</td>
                  <td>{eq.engineHours.toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                      <div className="confidence-bar" style={{ width: '60px' }}>
                        <div className="confidence-fill" style={{
                          width: `${eq.utilization}%`,
                          background: eq.utilization >= 80 ? 'var(--success)' : eq.utilization >= 50 ? 'var(--warning)' : 'var(--danger)'
                        }} />
                      </div>
                      <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600 }}>{eq.utilization}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
