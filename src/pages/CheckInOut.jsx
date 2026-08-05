import { useState } from 'react';
import {
  MapPin, Keyboard, Upload, CheckCircle, Navigation,
  AlertTriangle, Crosshair, ShieldCheck, Compass
} from 'lucide-react';
import { equipment, operators, sites, customers, geofenceZones } from '../data/mockData';

export default function CheckInOut() {
  const [method, setMethod] = useState('geofence'); // 'geofence' | 'manual'
  const [equipmentId, setEquipmentId] = useState('CAT-320-001');
  const [selectedOperator, setSelectedOperator] = useState('');
  const [selectedSite, setSelectedSite] = useState(sites[0].id);
  const [selectedCustomer, setSelectedCustomer] = useState(customers[0].id);
  const [condition, setCondition] = useState('Good');
  const [damageNotes, setDamageNotes] = useState('');
  const [action, setAction] = useState('checkout');
  const [simulatingGPS, setSimulatingGPS] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);

  // Telemetry GPS simulation states
  const [simulatedLat, setSimulatedLat] = useState(41.8781);
  const [simulatedLng, setSimulatedLng] = useState(-87.6298);
  const [geofenceStatus, setGeofenceStatus] = useState('INSIDE'); // INSIDE, EXITING, OUTSIDE
  const [distanceToSiteCenter, setDistanceToSiteCenter] = useState(25); // in meters

  const foundEquipment = equipment.find(e => e.id === equipmentId);
  const targetSite = sites.find(s => s.id === selectedSite);

  const handleSimulateTelemetryScan = () => {
    setSimulatingGPS(true);
    setTimeout(() => {
      if (action === 'checkout') {
        // Simulating equipment entering the site geofence zone
        setSimulatedLat(targetSite.lat + 0.0001);
        setSimulatedLng(targetSite.lng + 0.0001);
        setGeofenceStatus('INSIDE');
        setDistanceToSiteCenter(45);
      } else {
        // Simulating equipment exiting site boundary back to yard
        setSimulatedLat(targetSite.lat + 0.0080);
        setSimulatedLng(targetSite.lng + 0.0080);
        setGeofenceStatus('EXITING');
        setDistanceToSiteCenter(850);
      }
      setSimulatingGPS(false);
    }, 1500);
  };

  const handleImageUpload = () => {
    setUploadedImages(prev => [...prev, `inspection_geofence_${prev.length + 1}.jpg`]);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Automated Geofence Check-In / Check-Out</h1>
          <p>Real-time GPS telemetry tracking & automatic site geofence entry/exit verification</p>
        </div>
      </div>

      {/* Action Toggle */}
      <div className="tabs" style={{ marginBottom: 'var(--space-2xl)' }}>
        <button className={`tab ${action === 'checkout' ? 'active' : ''}`} onClick={() => setAction('checkout')}>
          Check-Out (Dispatch to Geofence Site)
        </button>
        <button className={`tab ${action === 'checkin' ? 'active' : ''}`} onClick={() => setAction('checkin')}>
          Check-In (Geofence Exit / Return)
        </button>
      </div>

      {/* Method Selection (Geofence Telemetry & Manual Entry) */}
      <div className="checkin-tabs">
        <div className={`checkin-tab ${method === 'geofence' ? 'active' : ''}`} onClick={() => setMethod('geofence')}>
          <div className="tab-icon">
            <Navigation size={28} style={{ color: method === 'geofence' ? 'var(--cat-yellow)' : 'var(--text-muted)' }} />
          </div>
          <div className="tab-label">GPS Geofence Telemetry</div>
          <div className="tab-desc">Auto-track entry & exit coordinates</div>
        </div>

        <div className={`checkin-tab ${method === 'manual' ? 'active' : ''}`} onClick={() => setMethod('manual')}>
          <div className="tab-icon">
            <Keyboard size={28} style={{ color: method === 'manual' ? 'var(--cat-yellow)' : 'var(--text-muted)' }} />
          </div>
          <div className="tab-label">Manual Dispatch Entry</div>
          <div className="tab-desc">Override with manual equipment ID</div>
        </div>
      </div>

      <div className="checkin-layout">
        {/* Left: Geofence Scanner / Equipment Selector */}
        <div>
          {method === 'geofence' && (
            <div className="card" style={{ marginBottom: 'var(--space-xl)' }}>
              <div className="card-header">
                <span className="card-title">Live Geofence GPS Sensor Telemetry</span>
                <span className="status-badge good">GPS Telemetry Active</span>
              </div>

              <div className="form-group">
                <label className="form-label">Select Equipment Sensor Stream</label>
                <select className="form-select" value={equipmentId} onChange={e => setEquipmentId(e.target.value)}>
                  {equipment.map(e => (
                    <option key={e.id} value={e.id}>{e.id} — {e.model} ({e.type})</option>
                  ))}
                </select>
              </div>

              {/* Simulated GPS Radar Card */}
              <div style={{
                background: 'var(--bg-input)', border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)', padding: 'var(--space-lg)', textAlign: 'center',
                marginBottom: 'var(--space-lg)', position: 'relative'
              }}>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <Crosshair size={24} style={{ color: 'var(--cat-yellow)' }} />
                  <span style={{ fontWeight: 700, fontSize: 'var(--font-md)' }}>
                    Site: {targetSite?.name}
                  </span>
                </div>

                <div className="detail-grid" style={{ margin: '0 auto', maxWidth: 360, textAlign: 'left' }}>
                  <div>
                    <div className="detail-row"><span className="detail-label">Current Lat</span><span className="detail-value">{simulatedLat.toFixed(4)}° N</span></div>
                    <div className="detail-row"><span className="detail-label">Current Lng</span><span className="detail-value">{simulatedLng.toFixed(4)}° W</span></div>
                  </div>
                  <div>
                    <div className="detail-row"><span className="detail-label">Boundary Distance</span><span className="detail-value">{distanceToSiteCenter}m from Center</span></div>
                    <div className="detail-row">
                      <span className="detail-label">Geofence Status</span>
                      <span className={`status-badge ${geofenceStatus === 'INSIDE' ? 'good' : 'warning'}`}>
                        {geofenceStatus}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: 'var(--space-md)' }}
                  onClick={handleSimulateTelemetryScan}
                >
                  <Compass size={14} /> {simulatingGPS ? 'Acquiring Satellite Lock...' : 'Refresh GPS Coordinates'}
                </button>
              </div>
            </div>
          )}

          {method === 'manual' && (
            <div className="card" style={{ marginBottom: 'var(--space-xl)' }}>
              <div className="card-header">
                <span className="card-title">Manual Dispatch Lookup</span>
              </div>
              <div className="form-group">
                <label className="form-label">Equipment ID</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="e.g. CAT-320-001"
                  value={equipmentId}
                  onChange={e => setEquipmentId(e.target.value.toUpperCase())}
                />
              </div>
            </div>
          )}

          {/* Equipment Preview */}
          {foundEquipment && (
            <div className="card">
              <div className="card-header">
                <span className="card-title">Equipment Inspection Snapshot</span>
                <span className={`status-badge ${foundEquipment.status}`}>
                  {foundEquipment.status.toUpperCase()}
                </span>
              </div>
              <div className="detail-row"><span className="detail-label">Equipment ID</span><span className="detail-value">{foundEquipment.id}</span></div>
              <div className="detail-row"><span className="detail-label">Model & Year</span><span className="detail-value">{foundEquipment.model} ({foundEquipment.year})</span></div>
              <div className="detail-row"><span className="detail-label">Serial Number</span><span className="detail-value">{foundEquipment.serial}</span></div>
              <div className="detail-row"><span className="detail-label">Engine Hours</span><span className="detail-value">{foundEquipment.engineHours.toLocaleString()}h</span></div>
              <div className="detail-row"><span className="detail-label">Fuel Level</span><span className="detail-value">{foundEquipment.fuelUsage}L Remaining</span></div>
            </div>
          )}
        </div>

        {/* Right: Geofence Dispatch / Return Form */}
        <div>
          <div className="card" style={{ marginBottom: 'var(--space-xl)' }}>
            <div className="card-header">
              <span className="card-title">{action === 'checkout' ? 'Geofence Dispatch Contract' : 'Geofence Exit Return Record'}</span>
            </div>

            <div className="form-group">
              <label className="form-label">Geofenced Site Location</label>
              <select className="form-select" value={selectedSite} onChange={e => setSelectedSite(e.target.value)}>
                {sites.map(s => <option key={s.id} value={s.id}>{s.name} (Radius: 500m around {s.location})</option>)}
              </select>
            </div>

            {action === 'checkout' && (
              <>
                <div className="form-group">
                  <label className="form-label">Assigned Customer</label>
                  <select className="form-select" value={selectedCustomer} onChange={e => setSelectedCustomer(e.target.value)}>
                    {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Assign Machine Operator</label>
                  <select className="form-select" value={selectedOperator} onChange={e => setSelectedOperator(e.target.value)}>
                    <option value="">Select Certified Operator</option>
                    {operators.map(op => <option key={op.id} value={op.id}>{op.name} ({op.license})</option>)}
                  </select>
                </div>
              </>
            )}

            {/* Return Condition */}
            <div className="form-group">
              <label className="form-label">Equipment Condition Assessment</label>
              <div className="condition-options">
                {['Excellent', 'Good', 'Fair', 'Poor'].map(c => (
                  <div
                    key={c}
                    className={`condition-option ${condition === c ? 'selected' : ''}`}
                    onClick={() => setCondition(c)}
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>

            {/* Damage Notes */}
            <div className="form-group">
              <label className="form-label">Condition & Telemetry Notes</label>
              <textarea
                className="form-textarea"
                placeholder="Log physical status, tire/track wear, or geofence boundary anomalies..."
                value={damageNotes}
                onChange={e => setDamageNotes(e.target.value)}
              />
            </div>
          </div>

          {/* Inspection Image Upload */}
          <div className="card" style={{ marginBottom: 'var(--space-xl)' }}>
            <div className="card-header">
              <span className="card-title">Attach Site Arrival / Exit Inspection Photos</span>
            </div>
            <div className="upload-zone" onClick={handleImageUpload}>
              <Upload size={32} className="upload-icon" />
              <div className="upload-text">Click to upload inspection photo</div>
              <div className="upload-hint">Saves image with embedded GPS location tag</div>
            </div>
            {uploadedImages.length > 0 && (
              <div style={{ marginTop: 'var(--space-md)', display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
                {uploadedImages.map((img, i) => (
                  <div key={i} style={{
                    padding: '4px 10px', background: 'var(--success-bg)', borderRadius: 'var(--radius-sm)',
                    fontSize: 'var(--font-xs)', color: 'var(--success)', fontWeight: 600
                  }}>
                    📷 {img} (GPS Verified)
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Confirm Button */}
          <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
            <ShieldCheck size={20} />
            {action === 'checkout' ? 'Confirm Geofence Check-Out & Dispatch' : 'Confirm Geofence Check-In & Complete Return'}
          </button>
        </div>
      </div>
    </div>
  );
}
