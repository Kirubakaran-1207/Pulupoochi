import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Area, AreaChart
} from 'recharts';
import {
  TrendingUp, ArrowRight, Target, BarChart3, Map, Gauge
} from 'lucide-react';
import { forecastData, siteWiseDemand, suggestedTransfers, demandHeatmapData } from '../data/mockData';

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

export default function DemandForecast() {
  const overallConfidence = 84;

  const types = ['Excavator', 'Bulldozer', 'Loader', 'Truck', 'Crane', 'Backhoe'];
  const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];

  const getHeatmapColor = (value) => {
    if (value >= 10) return '#FFCB05';
    if (value >= 7) return 'rgba(255, 203, 5, 0.7)';
    if (value >= 5) return 'rgba(255, 203, 5, 0.45)';
    if (value >= 3) return 'rgba(255, 203, 5, 0.25)';
    return 'rgba(255, 203, 5, 0.1)';
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Demand Forecast</h1>
          <p>AI-powered equipment demand prediction using historical rental data</p>
        </div>
        <div className="page-header-actions">
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-sm)',
            padding: '6px 14px', background: 'var(--success-bg)', borderRadius: 'var(--radius-md)'
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)' }} />
            <span style={{ fontSize: 'var(--font-sm)', fontWeight: 600, color: 'var(--success)' }}>
              Model Accuracy: {overallConfidence}%
            </span>
          </div>
        </div>
      </div>

      {/* Forecast Confidence */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 'var(--space-2xl)' }}>
        <div className="kpi-card" style={{ '--kpi-accent': '#FFCB05', '--kpi-bg': 'rgba(255,203,5,0.12)' }}>
          <div className="kpi-card-top">
            <div className="kpi-icon"><Target size={20} /></div>
          </div>
          <div className="kpi-value">42</div>
          <div className="kpi-label">Total Predicted Demand (Next Quarter)</div>
        </div>
        <div className="kpi-card" style={{ '--kpi-accent': '#22C55E', '--kpi-bg': 'rgba(34,197,94,0.12)' }}>
          <div className="kpi-card-top">
            <div className="kpi-icon"><TrendingUp size={20} /></div>
          </div>
          <div className="kpi-value">+18%</div>
          <div className="kpi-label">Demand Growth vs Last Quarter</div>
        </div>
        <div className="kpi-card" style={{ '--kpi-accent': '#3B82F6', '--kpi-bg': 'rgba(59,130,246,0.12)' }}>
          <div className="kpi-card-top">
            <div className="kpi-icon"><BarChart3 size={20} /></div>
          </div>
          <div className="kpi-value">Excavator</div>
          <div className="kpi-label">Highest Demand Equipment Type</div>
        </div>
        <div className="kpi-card" style={{ '--kpi-accent': '#8B5CF6', '--kpi-bg': 'rgba(139,92,246,0.12)' }}>
          <div className="kpi-card-top">
            <div className="kpi-icon"><Map size={20} /></div>
          </div>
          <div className="kpi-value">Downtown</div>
          <div className="kpi-label">Highest Demand Site</div>
        </div>
      </div>

      <div className="chart-grid">
        {/* Predicted Equipment Demand */}
        <div className="chart-card" style={{ gridColumn: 'span 2' }}>
          <div className="chart-card-header">
            <span className="chart-card-title">Predicted Equipment Demand</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="excGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFCB05" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#FFCB05" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="bulGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area type="monotone" dataKey="excavators" stroke="#FFCB05" fill="url(#excGrad)" strokeWidth={2} name="Excavators" />
              <Area type="monotone" dataKey="bulldozers" stroke="#3B82F6" fill="url(#bulGrad)" strokeWidth={2} name="Bulldozers" />
              <Line type="monotone" dataKey="loaders" stroke="#22C55E" strokeWidth={2} name="Loaders" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="trucks" stroke="#EF4444" strokeWidth={2} name="Trucks" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="cranes" stroke="#8B5CF6" strokeWidth={2} name="Cranes" dot={{ r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Machine Wise Demand */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Machine-Wise Demand (Next Month)</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={[
              { type: 'Excavator', current: 4, predicted: 10 },
              { type: 'Bulldozer', current: 2, predicted: 5 },
              { type: 'Loader', current: 2, predicted: 6 },
              { type: 'Truck', current: 2, predicted: 7 },
              { type: 'Crane', current: 1, predicted: 3 },
              { type: 'Backhoe', current: 1, predicted: 3 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="type" stroke="var(--text-muted)" fontSize={11} />
              <YAxis stroke="var(--text-muted)" fontSize={11} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="current" fill="#3B82F6" name="Current Inventory" radius={[4, 4, 0, 0]} />
              <Bar dataKey="predicted" fill="#FFCB05" name="Predicted Demand" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Demand Heatmap */}
        <div className="chart-card">
          <div className="chart-card-header">
            <span className="chart-card-title">Demand Heatmap</span>
          </div>
          <div style={{ padding: 'var(--space-md)' }}>
            {/* Header row */}
            <div style={{ display: 'grid', gridTemplateColumns: '80px repeat(6, 1fr)', gap: '3px', marginBottom: '3px' }}>
              <div />
              {months.map(m => (
                <div key={m} style={{ textAlign: 'center', fontSize: 'var(--font-xs)', color: 'var(--text-muted)', padding: '4px' }}>
                  {m}
                </div>
              ))}
            </div>
            {/* Data rows */}
            {types.map(type => (
              <div key={type} style={{ display: 'grid', gridTemplateColumns: '80px repeat(6, 1fr)', gap: '3px', marginBottom: '3px' }}>
                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', padding: '8px 4px', display: 'flex', alignItems: 'center' }}>
                  {type}
                </div>
                {months.map(month => {
                  const cell = demandHeatmapData.find(d => d.type === type && d.month === month);
                  return (
                    <div
                      key={month}
                      className="heatmap-cell"
                      style={{
                        background: getHeatmapColor(cell?.value || 0),
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-primary)',
                        borderRadius: 'var(--radius-sm)', padding: '8px',
                      }}
                      title={`${type} - ${month}: ${cell?.value || 0} units`}
                    >
                      {cell?.value || 0}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Site Wise Demand Table */}
      <div className="card" style={{ marginBottom: 'var(--space-2xl)', marginTop: 'var(--space-lg)' }}>
        <div className="card-header">
          <span className="card-title">Site-Wise Demand Forecast</span>
        </div>
        <div className="table-container" style={{ border: 'none' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Site</th>
                <th>Current Equipment</th>
                <th>Predicted Need</th>
                <th>Trend</th>
                <th>Confidence</th>
                <th>Gap</th>
              </tr>
            </thead>
            <tbody>
              {siteWiseDemand.map((s, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{s.site}</td>
                  <td>{s.current}</td>
                  <td style={{ fontWeight: 600, color: 'var(--cat-yellow)' }}>{s.predicted}</td>
                  <td>
                    <span className={`status-badge ${s.trend === 'up' ? 'active' : s.trend === 'down' ? 'overdue' : 'available'}`}>
                      {s.trend === 'up' ? '↑ Growing' : s.trend === 'down' ? '↓ Declining' : '→ Stable'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                      <div className="confidence-bar" style={{ width: '80px' }}>
                        <div className="confidence-fill" style={{
                          width: `${s.confidence}%`,
                          background: s.confidence >= 85 ? 'var(--success)' : s.confidence >= 70 ? 'var(--warning)' : 'var(--danger)'
                        }} />
                      </div>
                      <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600 }}>{s.confidence}%</span>
                    </div>
                  </td>
                  <td>
                    {s.predicted - s.current > 0 ? (
                      <span style={{ color: 'var(--danger)', fontWeight: 600 }}>Need +{s.predicted - s.current}</span>
                    ) : s.predicted - s.current < 0 ? (
                      <span style={{ color: 'var(--success)', fontWeight: 600 }}>Surplus {Math.abs(s.predicted - s.current)}</span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>Balanced</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Suggested Equipment Transfers */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">🤖 AI Suggested Equipment Transfers</span>
        </div>
        <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
          {suggestedTransfers.map((t, i) => (
            <div key={i} className="transfer-card">
              <div className="transfer-site">
                <div className="transfer-site-name">{t.from}</div>
                <div className="transfer-site-count">Source</div>
              </div>
              <div className="transfer-arrow">
                <ArrowRight size={24} />
              </div>
              <div className="transfer-site">
                <div className="transfer-site-name">{t.to}</div>
                <div className="transfer-site-count">Destination</div>
              </div>
              <div style={{ flex: 2, padding: '0 var(--space-lg)' }}>
                <div style={{ fontSize: 'var(--font-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>{t.equipment}</div>
                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>{t.reason}</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 'var(--font-sm)', fontWeight: 700, color: 'var(--success)' }}>{t.confidence}%</div>
                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>Confidence</div>
              </div>
              <button className="btn btn-primary btn-sm">Execute</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
