import { useParams, useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowLeft, MapPin, User, Calendar, Fuel, Clock, Activity,
  Gauge, Wrench, Building, Phone
} from 'lucide-react';
import { equipment, rentalHistory, maintenanceHistory } from '../data/mockData';

export default function EquipmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const eq = equipment.find(e => e.id === id) || equipment[0];

  const statusClass = {
    active: 'active', available: 'available', overdue: 'overdue',
    maintenance: 'maintenance', idle: 'idle'
  };

  const timeline = [
    { date: '2026-08-05 09:15', event: 'Engine started — Runtime began' },
    { date: '2026-08-05 07:30', event: 'Daily inspection completed by operator' },
    { date: '2026-08-04 17:00', event: 'Engine shutdown — End of shift' },
    { date: '2026-08-04 06:45', event: 'Fuel refill — 120L added' },
    { date: '2026-08-03 08:00', event: 'Operator check-in for shift' },
    { date: '2026-08-01 10:00', event: 'Equipment checked out to site' },
    { date: '2026-07-30 14:00', event: 'Pre-rental inspection completed' },
    { date: '2026-07-28 09:00', event: 'Scheduled maintenance completed' },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-xs)' }}>
            <button className="btn btn-ghost btn-icon" onClick={() => navigate('/fleet')}>
              <ArrowLeft size={20} />
            </button>
            <h1>{eq.model}</h1>
            <span className={`status-badge ${statusClass[eq.status]}`}>
              <span className={`status-dot ${eq.status === 'active' ? 'pulse' : ''}`} />
              {eq.status.charAt(0).toUpperCase() + eq.status.slice(1)}
            </span>
          </div>
          <p>Equipment ID: {eq.id} • Serial: {eq.serial}</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-secondary">
            <Wrench size={16} /> Schedule Maintenance
          </button>
          <button className="btn btn-primary">
            <Activity size={16} /> Live Tracking
          </button>
        </div>
      </div>

      {/* Top Grid: Info + QR Code */}
      <div className="detail-grid" style={{ gridTemplateColumns: '2fr 1fr', marginBottom: 'var(--space-2xl)' }}>
        {/* Equipment Information */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Equipment Information</span>
          </div>
          <div className="detail-grid" style={{ margin: 0 }}>
            <div>
              <div className="detail-row">
                <span className="detail-label">Model</span>
                <span className="detail-value">{eq.model}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Type</span>
                <span className="detail-value">{eq.type}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Year</span>
                <span className="detail-value">{eq.year}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Serial Number</span>
                <span className="detail-value">{eq.serial}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Hourly Rate</span>
                <span className="detail-value">${eq.hourlyRate}/hr</span>
              </div>
            </div>
            <div>
              <div className="detail-row">
                <span className="detail-label">Current Customer</span>
                <span className="detail-value">{eq.customer?.name || '—'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Operator</span>
                <span className="detail-value">{eq.operator?.name || '—'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Current Site</span>
                <span className="detail-value">{eq.site?.name || '—'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Location</span>
                <span className="detail-value">{eq.site?.location || '—'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Health Status</span>
                <span className={`status-badge ${eq.healthStatus}`}>
                  {eq.healthStatus.charAt(0).toUpperCase() + eq.healthStatus.slice(1)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* QR Code & Live Status */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-lg)' }}>
          <div className="card-title" style={{ alignSelf: 'flex-start' }}>QR Code</div>
          <div className="qr-container">
            <QRCodeSVG
              value={`CAT-RENTAL:${eq.id}|${eq.serial}|${eq.type}`}
              size={160}
              bgColor="#ffffff"
              fgColor="#1A1A1A"
              level="H"
              includeMargin={false}
            />
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'var(--font-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>{eq.id}</div>
            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>Scan for quick check-in/out</div>
          </div>
        </div>
      </div>

      {/* Usage Metrics */}
      <div className="metric-row">
        <div className="metric-card">
          <Clock size={20} style={{ color: 'var(--cat-yellow)', marginBottom: '4px' }} />
          <div className="metric-value">{eq.engineHours.toLocaleString()}</div>
          <div className="metric-label">Engine Hours</div>
        </div>
        <div className="metric-card">
          <Fuel size={20} style={{ color: '#EF4444', marginBottom: '4px' }} />
          <div className="metric-value">{eq.fuelUsage}L</div>
          <div className="metric-label">Fuel Usage</div>
        </div>
        <div className="metric-card">
          <Clock size={20} style={{ color: '#6B7280', marginBottom: '4px' }} />
          <div className="metric-value">{eq.idleHours}</div>
          <div className="metric-label">Idle Hours</div>
        </div>
        <div className="metric-card">
          <Activity size={20} style={{ color: '#22C55E', marginBottom: '4px' }} />
          <div className="metric-value">{eq.runtime}</div>
          <div className="metric-label">Runtime</div>
        </div>
        <div className="metric-card">
          <Gauge size={20} style={{ color: '#8B5CF6', marginBottom: '4px' }} />
          <div className="metric-value">{eq.utilization}%</div>
          <div className="metric-label">Utilization</div>
        </div>
        <div className="metric-card">
          <Calendar size={20} style={{ color: '#3B82F6', marginBottom: '4px' }} />
          <div className="metric-value">{eq.rentalDays}</div>
          <div className="metric-label">Rental Days</div>
        </div>
      </div>

      {/* Rental History & Maintenance History */}
      <div className="detail-grid" style={{ marginBottom: 'var(--space-2xl)' }}>
        <div className="card">
          <div className="card-header">
            <span className="card-title">Rental History</span>
          </div>
          <div className="table-container" style={{ border: 'none' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Rental ID</th>
                  <th>Customer</th>
                  <th>Site</th>
                  <th>Period</th>
                  <th>Days</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rentalHistory.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 600 }}>{r.id}</td>
                    <td>{r.customer}</td>
                    <td>{r.site}</td>
                    <td>{r.checkIn} → {r.checkOut}</td>
                    <td>{r.days}</td>
                    <td>
                      <span className={`status-badge ${r.status === 'active' ? 'active' : 'available'}`}>
                        {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Maintenance History</span>
          </div>
          <div className="table-container" style={{ border: 'none' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                {maintenanceHistory.map(m => (
                  <tr key={m.id}>
                    <td style={{ fontWeight: 600 }}>{m.id}</td>
                    <td>
                      <span className={`status-badge ${m.type === 'Scheduled' ? 'available' : 'warning'}`}>
                        {m.type}
                      </span>
                    </td>
                    <td style={{ whiteSpace: 'normal', maxWidth: '200px' }}>{m.description}</td>
                    <td>{m.date}</td>
                    <td>${m.cost.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Equipment Timeline</span>
        </div>
        <div className="timeline">
          {timeline.map((item, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-content">{item.event}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
