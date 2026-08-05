import { useState } from 'react';
import {
  UserCheck, Send, CheckCircle, AlertTriangle, ArrowRight,
  Clock, Plus, ShieldAlert, Sparkles, Filter, RefreshCw
} from 'lucide-react';
import { consumerRequests, equipment, customers, sites } from '../data/mockData';

export default function ConsumerRequests() {
  const [requestsList, setRequestsList] = useState(consumerRequests);
  const [equipmentList, setEquipmentList] = useState(equipment);
  const [activeTab, setActiveTab] = useState('dealer'); // 'dealer' | 'consumer'
  const [selectedReq, setSelectedReq] = useState(requestsList[0]);

  // Consumer Request Form State
  const [newCustomer, setNewCustomer] = useState(customers[0].id);
  const [newSite, setNewSite] = useState(sites[0].id);
  const [newType, setNewType] = useState('Excavator');
  const [newModel, setNewModel] = useState('CAT 320 GC');
  const [newDuration, setNewDuration] = useState('14');
  const [newUrgency, setNewUrgency] = useState('high');
  const [newNotes, setNewNotes] = useState('');
  const [requestSuccessMsg, setRequestSuccessMsg] = useState('');

  // Unused / Idle Equipment (utilization < 50% or status 'idle')
  const idleEquipments = equipmentList.filter(
    e => (e.status === 'idle' || e.utilization < 50) && e.customer
  );

  // Available Equipments
  const availableEquipments = equipmentList.filter(
    e => e.status === 'available' && e.type === selectedReq?.equipmentType
  );
  const allAvailableEquipments = equipmentList.filter(e => e.status === 'available');

  const handleCreateRequest = (e) => {
    e.preventDefault();
    const cust = customers.find(c => c.id === newCustomer);
    const siteObj = sites.find(s => s.id === newSite);

    const newReq = {
      id: `REQ-${Math.floor(100 + Math.random() * 900)}`,
      customer: cust,
      site: siteObj,
      equipmentType: newType,
      preferredModel: newModel,
      durationDays: parseInt(newDuration),
      requiredDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
      urgency: newUrgency,
      status: 'pending',
      notes: newNotes || 'Requested via Consumer Portal'
    };

    setRequestsList([newReq, ...requestsList]);
    setSelectedReq(newReq);
    setRequestSuccessMsg(`Request ${newReq.id} submitted successfully! Dealer has been notified.`);
    setTimeout(() => setRequestSuccessMsg(''), 5000);
    setNewNotes('');
  };

  const handleAssignAvailable = (equipId) => {
    // Update equipment status to active and assign to consumer
    setEquipmentList(prev => prev.map(eq => {
      if (eq.id === equipId) {
        return {
          ...eq,
          status: 'active',
          site: selectedReq.site,
          customer: selectedReq.customer,
          checkIn: new Date().toISOString().split('T')[0],
          checkOut: new Date(Date.now() + selectedReq.durationDays * 86400000).toISOString().split('T')[0],
          rentalDays: selectedReq.durationDays,
          utilization: 75
        };
      }
      return eq;
    }));

    // Mark request as fulfilled
    setRequestsList(prev => prev.map(r => r.id === selectedReq.id ? { ...r, status: 'fulfilled' } : r));
    alert(`Equipment ${equipId} successfully assigned to ${selectedReq.customer.name}!`);
  };

  const handleRecallRequest = (equip) => {
    alert(`Recall & Transfer request sent to ${equip.customer.name} for ${equip.model} (${equip.id}). The equipment has high idle time (${equip.idleHours}h) and will be re-allocated to ${selectedReq.customer.name} upon confirmation.`);

    // Update equipment note / flag
    setEquipmentList(prev => prev.map(eq => {
      if (eq.id === equip.id) {
        return {
          ...eq,
          reallocationRequested: true,
          requestedForCustomer: selectedReq.customer.name
        };
      }
      return eq;
    }));
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Equipment Demand & Re-allocation Portal</h1>
          <p>Consumer equipment requests, side-by-side matching & idle machine transfer management</p>
        </div>
        <div className="page-header-actions">
          <div className="tabs" style={{ margin: 0 }}>
            <button
              className={`tab ${activeTab === 'dealer' ? 'active' : ''}`}
              onClick={() => setActiveTab('dealer')}
            >
              <UserCheck size={16} style={{ display: 'inline', marginRight: 6 }} /> Dealer Matching View
            </button>
            <button
              className={`tab ${activeTab === 'consumer' ? 'active' : ''}`}
              onClick={() => setActiveTab('consumer')}
            >
              <Send size={16} style={{ display: 'inline', marginRight: 6 }} /> Submit Consumer Request
            </button>
          </div>
        </div>
      </div>

      {requestSuccessMsg && (
        <div style={{
          padding: 'var(--space-md) var(--space-lg)', background: 'var(--success-bg)',
          color: 'var(--success)', border: '1px solid var(--success)',
          borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-lg)',
          display: 'flex', alignItems: 'center', gap: 'var(--space-md)'
        }}>
          <CheckCircle size={20} />
          <span style={{ fontWeight: 600 }}>{requestSuccessMsg}</span>
        </div>
      )}

      {activeTab === 'consumer' ? (
        <div className="checkin-layout">
          <div className="card">
            <div className="card-header">
              <span className="card-title">Consumer Equipment Request Form</span>
              <span className="card-subtitle">Submit requirement for Caterpillar machinery</span>
            </div>

            <form onSubmit={handleCreateRequest}>
              <div className="form-group">
                <label className="form-label">Customer / Company</label>
                <select className="form-select" value={newCustomer} onChange={e => setNewCustomer(e.target.value)}>
                  {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.contact})</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Project Site</label>
                <select className="form-select" value={newSite} onChange={e => setNewSite(e.target.value)}>
                  {sites.map(s => <option key={s.id} value={s.id}>{s.name} ({s.location})</option>)}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                <div className="form-group">
                  <label className="form-label">Equipment Category</label>
                  <select className="form-select" value={newType} onChange={e => setNewType(e.target.value)}>
                    {['Excavator', 'Bulldozer', 'Wheel Loader', 'Dump Truck', 'Telehandler', 'Crane', 'Backhoe Loader', 'Skid Steer'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Model</label>
                  <input className="form-input" value={newModel} onChange={e => setNewModel(e.target.value)} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                <div className="form-group">
                  <label className="form-label">Estimated Rental Days</label>
                  <input type="number" className="form-input" value={newDuration} onChange={e => setNewDuration(e.target.value)} required min="1" />
                </div>
                <div className="form-group">
                  <label className="form-label">Urgency Level</label>
                  <select className="form-select" value={newUrgency} onChange={e => setNewUrgency(e.target.value)}>
                    <option value="low">Low (Next 2-3 weeks)</option>
                    <option value="medium">Medium (Next 1 week)</option>
                    <option value="high">High (Within 48 hours)</option>
                    <option value="critical">Critical (Immediate)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Additional Project Details / Notes</label>
                <textarea className="form-textarea" value={newNotes} onChange={e => setNewNotes(e.target.value)} placeholder="Specify operational conditions, attachment needs, or site constraints..." />
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                <Send size={18} /> Submit Equipment Request
              </button>
            </form>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">Recent Equipment Requests</span>
            </div>
            <div className="table-container" style={{ border: 'none' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Equipment</th>
                    <th>Site</th>
                    <th>Urgency</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {requestsList.map(req => (
                    <tr key={req.id}>
                      <td style={{ fontWeight: 600, color: 'var(--cat-yellow)' }}>{req.id}</td>
                      <td>{req.customer.name}</td>
                      <td>{req.preferredModel} ({req.equipmentType})</td>
                      <td>{req.site.name}</td>
                      <td>
                        <span className={`status-badge ${req.urgency === 'critical' ? 'critical' : req.urgency === 'high' ? 'warning' : 'available'}`}>
                          {req.urgency.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge ${req.status === 'fulfilled' ? 'good' : 'idle'}`}>
                          {req.status === 'fulfilled' ? 'Assigned' : 'Pending Dealer'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Dealer Side-by-Side View */
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: 'var(--space-xl)' }}>
          {/* Left Column: Needed / Requested Equipments */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">1. Needed Equipment (Requests)</span>
              <span className="status-badge warning">{requestsList.filter(r => r.status === 'pending').length} Pending</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
              {requestsList.map(req => (
                <div
                  key={req.id}
                  onClick={() => setSelectedReq(req)}
                  style={{
                    padding: 'var(--space-md)',
                    border: `2px solid ${selectedReq?.id === req.id ? 'var(--cat-yellow)' : 'var(--border-color)'}`,
                    borderRadius: 'var(--radius-md)',
                    background: selectedReq?.id === req.id ? 'var(--cat-yellow-light)' : 'var(--bg-card)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{req.customer.name}</span>
                    <span className={`status-badge ${req.urgency === 'critical' || req.urgency === 'high' ? 'critical' : 'warning'}`}>
                      {req.urgency} urgency
                    </span>
                  </div>
                  <div style={{ fontSize: 'var(--font-sm)', fontWeight: 600, color: 'var(--cat-yellow)' }}>
                    Needed: {req.preferredModel} ({req.equipmentType})
                  </div>
                  <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', marginTop: 4 }}>
                    Site: {req.site.name} • {req.durationDays} Days Needed
                  </div>
                  {req.status === 'fulfilled' && (
                    <div style={{ marginTop: 6, fontSize: 'var(--font-xs)', color: 'var(--success)', fontWeight: 600 }}>
                      ✓ Fulfilled & Assigned
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Side-by-Side Options for Selected Request */}
          {selectedReq ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
              {/* Selected Request Focus Card */}
              <div className="card" style={{ borderLeft: '4px solid var(--cat-yellow)' }}>
                <div className="card-header">
                  <span className="card-title">Matching for {selectedReq.id} — {selectedReq.customer.name}</span>
                  <span className={`status-badge ${selectedReq.status === 'fulfilled' ? 'good' : 'warning'}`}>
                    {selectedReq.status.toUpperCase()}
                  </span>
                </div>
                <div className="detail-grid" style={{ margin: 0 }}>
                  <div>
                    <div className="detail-row"><span className="detail-label">Requested Machine</span><span className="detail-value">{selectedReq.preferredModel} ({selectedReq.equipmentType})</span></div>
                    <div className="detail-row"><span className="detail-label">Destination Site</span><span className="detail-value">{selectedReq.site.name}</span></div>
                  </div>
                  <div>
                    <div className="detail-row"><span className="detail-label">Duration</span><span className="detail-value">{selectedReq.durationDays} Days</span></div>
                    <div className="detail-row"><span className="detail-label">Notes</span><span className="detail-value">{selectedReq.notes}</span></div>
                  </div>
                </div>
              </div>

              {/* Option A: Available Equipments in Yard */}
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Option A: Available Yard Inventory ({availableEquipments.length} Matching Type)</span>
                </div>
                {availableEquipments.length > 0 ? (
                  <div className="table-container" style={{ border: 'none' }}>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Equip ID</th>
                          <th>Model</th>
                          <th>Type</th>
                          <th>Hourly Rate</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {availableEquipments.map(eq => (
                          <tr key={eq.id}>
                            <td style={{ fontWeight: 600, color: 'var(--cat-yellow)' }}>{eq.id}</td>
                            <td>{eq.model}</td>
                            <td>{eq.type}</td>
                            <td>${eq.hourlyRate}/hr</td>
                            <td>
                              <button
                                className="btn btn-primary btn-sm"
                                disabled={selectedReq.status === 'fulfilled'}
                                onClick={() => handleAssignAvailable(eq.id)}
                              >
                                <CheckCircle size={14} /> Assign Machine
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div style={{ padding: 'var(--space-md)', color: 'var(--text-muted)', fontSize: 'var(--font-sm)' }}>
                    No unassigned <strong>{selectedReq.equipmentType}</strong> currently in yard. See idle equipment transfers below.
                  </div>
                )}
              </div>

              {/* Option B: Idle / Unused Equipment at Other Consumer Sites */}
              <div className="card" style={{ border: '1px solid rgba(239,68,68,0.3)' }}>
                <div className="card-header">
                  <span className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--warning)' }}>
                    <AlertTriangle size={18} /> Option B: Request Transfer from Non-Utilized Consumer Equipment
                  </span>
                </div>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>
                  These machines are currently leased to other consumers but have high idle hours / near-zero utilization. Dealer can request consumer recall & transfer.
                </p>

                <div className="table-container" style={{ border: 'none' }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Machine ID</th>
                        <th>Current Consumer</th>
                        <th>Current Site</th>
                        <th>Idle Hours</th>
                        <th>Util %</th>
                        <th>Recall Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {idleEquipments.map(eq => (
                        <tr key={eq.id}>
                          <td style={{ fontWeight: 600, color: 'var(--cat-yellow)' }}>{eq.id} ({eq.model})</td>
                          <td>{eq.customer?.name}</td>
                          <td>{eq.site?.name}</td>
                          <td style={{ color: 'var(--danger)', fontWeight: 600 }}>{eq.idleHours}h Idle</td>
                          <td>
                            <span className="status-badge critical">{eq.utilization}% Util</span>
                          </td>
                          <td>
                            {eq.reallocationRequested ? (
                              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--warning)', fontWeight: 600 }}>
                                ⏳ Recall Pending
                              </span>
                            ) : (
                              <button
                                className="btn btn-secondary btn-sm"
                                onClick={() => handleRecallRequest(eq)}
                              >
                                <RefreshCw size={14} /> Request Recall & Reallocate
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-state">Select a consumer request from the left list to view available equipment matching options.</div>
          )}
        </div>
      )}
    </div>
  );
}
