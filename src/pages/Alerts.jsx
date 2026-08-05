import { useState } from 'react';
import {
  AlertTriangle, Clock, Fuel, MapPin, User,
  Wrench, Bell, Shield, CheckCircle, XCircle
} from 'lucide-react';
import { alertsData } from '../data/mockData';

const alertTypes = [
  { key: 'all', label: 'All Alerts', count: alertsData.length },
  { key: 'critical', label: 'Critical', count: alertsData.filter(a => a.severity === 'critical').length },
  { key: 'warning', label: 'Warning', count: alertsData.filter(a => a.severity === 'warning').length },
  { key: 'overdue', label: 'Overdue', count: alertsData.filter(a => a.type === 'overdue').length },
  { key: 'upcoming', label: 'Upcoming Returns', count: alertsData.filter(a => a.type === 'upcoming').length },
  { key: 'maintenance', label: 'Maintenance', count: alertsData.filter(a => a.type === 'maintenance').length },
  { key: 'idle', label: 'Idle', count: alertsData.filter(a => a.type === 'idle').length },
  { key: 'fuel', label: 'Fuel', count: alertsData.filter(a => a.type === 'fuel').length },
  { key: 'no_operator', label: 'No Operator', count: alertsData.filter(a => a.type === 'no_operator').length },
  { key: 'location', label: 'Wrong Location', count: alertsData.filter(a => a.type === 'location').length },
];

const typeIcons = {
  overdue: AlertTriangle,
  upcoming: Clock,
  maintenance: Wrench,
  idle: Clock,
  fuel: Fuel,
  no_operator: User,
  location: MapPin,
  critical: Shield,
};

export default function Alerts() {
  const [filter, setFilter] = useState('all');
  const [alerts, setAlerts] = useState(alertsData);

  const filtered = filter === 'all'
    ? alerts
    : filter === 'critical' || filter === 'warning'
      ? alerts.filter(a => a.severity === filter)
      : alerts.filter(a => a.type === filter);

  const toggleAcknowledge = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, acknowledged: !a.acknowledged } : a));
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Alerts & Notifications</h1>
          <p>Monitor critical events and upcoming actions across your fleet</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-secondary" onClick={() => setAlerts(prev => prev.map(a => ({ ...a, acknowledged: true })))}>
            <CheckCircle size={16} /> Acknowledge All
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', marginBottom: 'var(--space-2xl)' }}>
        <div className="kpi-card" style={{ '--kpi-accent': '#EF4444', '--kpi-bg': 'rgba(239,68,68,0.12)' }}>
          <div className="kpi-value">{alertsData.filter(a => a.severity === 'critical').length}</div>
          <div className="kpi-label">Critical</div>
        </div>
        <div className="kpi-card" style={{ '--kpi-accent': '#F59E0B', '--kpi-bg': 'rgba(245,158,11,0.12)' }}>
          <div className="kpi-value">{alertsData.filter(a => a.severity === 'warning').length}</div>
          <div className="kpi-label">Warnings</div>
        </div>
        <div className="kpi-card" style={{ '--kpi-accent': '#EF4444', '--kpi-bg': 'rgba(239,68,68,0.12)' }}>
          <div className="kpi-value">{alertsData.filter(a => a.type === 'overdue').length}</div>
          <div className="kpi-label">Overdue</div>
        </div>
        <div className="kpi-card" style={{ '--kpi-accent': '#3B82F6', '--kpi-bg': 'rgba(59,130,246,0.12)' }}>
          <div className="kpi-value">{alertsData.filter(a => !a.acknowledged).length}</div>
          <div className="kpi-label">Unacknowledged</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap', marginBottom: 'var(--space-xl)' }}>
        {alertTypes.map(t => (
          <button
            key={t.key}
            className={`tab ${filter === t.key ? 'active' : ''}`}
            onClick={() => setFilter(t.key)}
            style={{
              background: filter === t.key ? 'var(--bg-card)' : 'transparent',
              border: `1px solid ${filter === t.key ? 'var(--cat-yellow)' : 'var(--border-color)'}`,
            }}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {/* Alert Cards */}
      <div>
        {filtered.map(alert => {
          const Icon = typeIcons[alert.type] || Bell;
          return (
            <div key={alert.id} className={`alert-card ${alert.severity}`} style={{ opacity: alert.acknowledged ? 0.6 : 1 }}>
              <div className={`alert-icon ${alert.severity}`}>
                <Icon size={18} />
              </div>
              <div className="alert-content">
                <div className="alert-title">
                  {alert.title}
                  {alert.acknowledged && (
                    <span style={{
                      marginLeft: '8px', fontSize: 'var(--font-xs)', color: 'var(--success)',
                      background: 'var(--success-bg)', padding: '1px 6px', borderRadius: '4px'
                    }}>
                      ✓ Acknowledged
                    </span>
                  )}
                </div>
                <div className="alert-description">{alert.description}</div>
                <div className="alert-meta">
                  <span>Equipment: {alert.equipment}</span>
                  <span>•</span>
                  <span>{alert.time}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-sm)', flexShrink: 0 }}>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => toggleAcknowledge(alert.id)}
                  title={alert.acknowledged ? 'Unacknowledge' : 'Acknowledge'}
                >
                  {alert.acknowledged ? <XCircle size={16} /> : <CheckCircle size={16} />}
                </button>
                <button className="btn btn-primary btn-sm">
                  View
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">✅</div>
          <div className="empty-text">No alerts in this category</div>
        </div>
      )}
    </div>
  );
}
