import { useState } from 'react';
import {
  AlertTriangle, Clock, Fuel, MapPin, User, Activity,
  Zap, Brain, ChevronDown, ChevronUp
} from 'lucide-react';
import { anomalyData } from '../data/mockData';

const typeLabels = {
  long_idle: 'Long Idle',
  unused: 'Unused Equipment',
  fuel_anomaly: 'Fuel Anomaly',
  runtime_anomaly: 'Runtime Anomaly',
  operator_mismatch: 'Operator Mismatch',
  location_mismatch: 'Location Mismatch',
  abnormal_usage: 'Abnormal Usage',
};

const typeIcons = {
  long_idle: Clock,
  unused: Activity,
  fuel_anomaly: Fuel,
  runtime_anomaly: Zap,
  operator_mismatch: User,
  location_mismatch: MapPin,
  abnormal_usage: AlertTriangle,
};

const severityStyles = {
  critical: { bg: 'var(--danger-bg)', color: 'var(--danger)', label: 'Critical' },
  high: { bg: 'rgba(239, 68, 68, 0.08)', color: '#F87171', label: 'High' },
  medium: { bg: 'var(--warning-bg)', color: 'var(--warning)', label: 'Medium' },
  low: { bg: 'rgba(107, 114, 128, 0.12)', color: 'var(--cat-gray)', label: 'Low' },
};

export default function AnomalyDetection() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState({});

  const types = [...new Set(anomalyData.map(a => a.type))];

  const categoryCounts = {};
  anomalyData.forEach(a => {
    categoryCounts[a.type] = (categoryCounts[a.type] || 0) + 1;
  });

  const filtered = filter === 'all' ? anomalyData : anomalyData.filter(a => a.type === filter);

  const toggleExpand = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Anomaly Detection</h1>
          <p>AI-powered anomaly detection across your fleet with actionable recommendations</p>
        </div>
        <div className="page-header-actions">
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-sm)',
            padding: '6px 12px', background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(59,130,246,0.15))',
            borderRadius: 'var(--radius-md)', border: '1px solid rgba(139,92,246,0.3)'
          }}>
            <Brain size={16} style={{ color: '#8B5CF6' }} />
            <span style={{ fontSize: 'var(--font-sm)', fontWeight: 600, color: '#8B5CF6' }}>
              AI Engine Active
            </span>
          </div>
        </div>
      </div>

      {/* Anomaly Category Summary */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', marginBottom: 'var(--space-2xl)' }}>
        {types.map(type => {
          const Icon = typeIcons[type];
          const count = categoryCounts[type];
          return (
            <div
              key={type}
              className="kpi-card"
              style={{
                '--kpi-accent': filter === type ? 'var(--cat-yellow)' : 'var(--cat-gray)',
                '--kpi-bg': filter === type ? 'var(--cat-yellow-light)' : 'rgba(107,114,128,0.08)',
                cursor: 'pointer',
                borderColor: filter === type ? 'var(--cat-yellow)' : undefined
              }}
              onClick={() => setFilter(filter === type ? 'all' : type)}
            >
              <div className="kpi-card-top">
                <div className="kpi-icon">
                  <Icon size={18} />
                </div>
              </div>
              <div className="kpi-value" style={{ fontSize: 'var(--font-2xl)' }}>{count}</div>
              <div className="kpi-label">{typeLabels[type]}</div>
            </div>
          );
        })}
      </div>

      {/* Anomaly Table */}
      <div className="table-container" style={{ marginBottom: 'var(--space-2xl)' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Severity</th>
              <th>Type</th>
              <th>Equipment</th>
              <th>Metric</th>
              <th>Description</th>
              <th>Detected</th>
              <th style={{ width: 40 }}></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(anomaly => {
              const sev = severityStyles[anomaly.severity];
              const Icon = typeIcons[anomaly.type];
              const isExpanded = expanded[anomaly.id];
              return (
                <>
                  <tr key={anomaly.id} className="clickable" onClick={() => toggleExpand(anomaly.id)}>
                    <td>
                      <span className="status-badge" style={{ background: sev.bg, color: sev.color }}>
                        {sev.label}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Icon size={14} style={{ color: sev.color }} />
                        {typeLabels[anomaly.type]}
                      </div>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--cat-yellow)' }}>{anomaly.equipment}</td>
                    <td style={{ fontWeight: 600 }}>{anomaly.metric}</td>
                    <td style={{ whiteSpace: 'normal', maxWidth: '300px', fontSize: 'var(--font-xs)' }}>
                      {anomaly.description}
                    </td>
                    <td>{anomaly.detected}</td>
                    <td>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </td>
                  </tr>
                  {isExpanded && (
                    <tr key={`${anomaly.id}-rec`}>
                      <td colSpan={7} style={{ background: 'var(--bg-input)', padding: 'var(--space-lg)' }}>
                        <div className="anomaly-card" style={{ border: 'none', background: 'transparent', padding: 0 }}>
                          <div className="ai-badge">
                            <Brain size={12} /> AI Recommendation
                          </div>
                          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                            {anomaly.recommendation}
                          </p>
                          <div style={{ marginTop: 'var(--space-md)', display: 'flex', gap: 'var(--space-sm)' }}>
                            <button className="btn btn-primary btn-sm">Apply Recommendation</button>
                            <button className="btn btn-secondary btn-sm">Dismiss</button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* AI Recommendation Summary Cards */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">🤖 AI Recommendation Summary</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-lg)' }}>
          <div className="anomaly-card">
            <div className="ai-badge"><Brain size={12} /> Fleet Optimization</div>
            <h4 style={{ fontSize: 'var(--font-md)', fontWeight: 600, color: 'var(--text-primary)', margin: 'var(--space-sm) 0' }}>
              Redistribute Idle Equipment
            </h4>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              3 machines show utilization below 45%. Transferring CAT 745 and CAT 420 XE to high-demand sites
              could increase fleet utilization by an estimated 12%.
            </p>
            <div style={{ marginTop: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
              <div className="confidence-bar" style={{ width: '100px' }}>
                <div className="confidence-fill" style={{ width: '87%', background: 'var(--success)' }} />
              </div>
              <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--success)' }}>87% Confidence</span>
            </div>
          </div>

          <div className="anomaly-card">
            <div className="ai-badge"><Brain size={12} /> Maintenance Alert</div>
            <h4 style={{ fontSize: 'var(--font-md)', fontWeight: 600, color: 'var(--text-primary)', margin: 'var(--space-sm) 0' }}>
              Prioritize D8T Inspection
            </h4>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              CAT D8T shows 3 concurrent anomalies: fuel overconsumption (+40%), location mismatch, and runtime excess.
              Recommend immediate physical inspection and customer contact.
            </p>
            <div style={{ marginTop: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
              <div className="confidence-bar" style={{ width: '100px' }}>
                <div className="confidence-fill" style={{ width: '94%', background: 'var(--danger)' }} />
              </div>
              <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--danger)' }}>94% Confidence</span>
            </div>
          </div>

          <div className="anomaly-card">
            <div className="ai-badge"><Brain size={12} /> Operational Insight</div>
            <h4 style={{ fontSize: 'var(--font-md)', fontWeight: 600, color: 'var(--text-primary)', margin: 'var(--space-sm) 0' }}>
              Night Operation Verification Needed
            </h4>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              CAT 950 GC at Mining Operations shows 35% night-time usage. Verify permits and operator scheduling.
              If authorized, consider adjusting maintenance schedule for 24/7 operations.
            </p>
            <div style={{ marginTop: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
              <div className="confidence-bar" style={{ width: '100px' }}>
                <div className="confidence-fill" style={{ width: '76%', background: 'var(--warning)' }} />
              </div>
              <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--warning)' }}>76% Confidence</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
