import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Download, Eye, Edit, ArrowUpDown } from 'lucide-react';
import { equipment } from '../data/mockData';

const statusColors = {
  active: 'active',
  available: 'available',
  overdue: 'overdue',
  maintenance: 'maintenance',
  idle: 'idle',
};

const healthColors = {
  good: 'good',
  warning: 'warning',
  critical: 'critical',
};

export default function FleetManagement() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [siteFilter, setSiteFilter] = useState('all');
  const [sortField, setSortField] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = equipment.filter(e => {
    const matchSearch = e.id.toLowerCase().includes(search.toLowerCase()) ||
      e.type.toLowerCase().includes(search.toLowerCase()) ||
      e.model.toLowerCase().includes(search.toLowerCase()) ||
      (e.operator?.name || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || e.status === statusFilter;
    const matchType = typeFilter === 'all' || e.type === typeFilter;
    const matchSite = siteFilter === 'all' || e.site?.name === siteFilter;
    return matchSearch && matchStatus && matchType && matchSite;
  });

  const sorted = [...filtered].sort((a, b) => {
    let aVal = a[sortField] ?? '';
    let bVal = b[sortField] ?? '';
    if (typeof aVal === 'string') aVal = aVal.toLowerCase();
    if (typeof bVal === 'string') bVal = bVal.toLowerCase();
    if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const types = [...new Set(equipment.map(e => e.type))];
  const siteNames = [...new Set(equipment.filter(e => e.site).map(e => e.site.name))];

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Fleet Management</h1>
          <p>Track and manage your entire equipment fleet</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-secondary">
            <Download size={16} /> Export
          </button>
          <button className="btn btn-primary">
            <Filter size={16} /> Add Equipment
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="search-input">
          <Search className="icon" size={16} />
          <input
            type="text"
            placeholder="Search by ID, type, model, operator..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="available">Available</option>
          <option value="overdue">Overdue</option>
          <option value="maintenance">Maintenance</option>
          <option value="idle">Idle</option>
        </select>
        <select className="filter-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="all">All Types</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="filter-select" value={siteFilter} onChange={e => setSiteFilter(e.target.value)}>
          <option value="all">All Sites</option>
          {siteNames.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Fleet Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('id')} style={{ cursor: 'pointer' }}>
                Equipment ID <ArrowUpDown size={12} style={{ opacity: 0.5 }} />
              </th>
              <th onClick={() => handleSort('type')} style={{ cursor: 'pointer' }}>
                Type <ArrowUpDown size={12} style={{ opacity: 0.5 }} />
              </th>
              <th>Current Site</th>
              <th>Status</th>
              <th>Operator</th>
              <th>Check-In</th>
              <th>Check-Out</th>
              <th onClick={() => handleSort('engineHours')} style={{ cursor: 'pointer' }}>
                Engine Hrs <ArrowUpDown size={12} style={{ opacity: 0.5 }} />
              </th>
              <th>Fuel (L)</th>
              <th>Idle Hrs</th>
              <th>Rental Days</th>
              <th>Location</th>
              <th>Health</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map(eq => (
              <tr key={eq.id} className="clickable" onClick={() => navigate(`/equipment/${eq.id}`)}>
                <td style={{ fontWeight: 600, color: 'var(--cat-yellow)' }}>{eq.id}</td>
                <td>{eq.type}</td>
                <td>{eq.site?.name || '—'}</td>
                <td>
                  <span className={`status-badge ${statusColors[eq.status]}`}>
                    <span className={`status-dot ${eq.status === 'active' ? 'pulse' : ''}`} />
                    {eq.status.charAt(0).toUpperCase() + eq.status.slice(1)}
                  </span>
                </td>
                <td>{eq.operator?.name || '—'}</td>
                <td>{eq.checkIn || '—'}</td>
                <td>{eq.checkOut || '—'}</td>
                <td>{eq.engineHours.toLocaleString()}</td>
                <td>{eq.fuelUsage}</td>
                <td>{eq.idleHours}</td>
                <td>{eq.rentalDays || '—'}</td>
                <td style={{ fontSize: 'var(--font-xs)' }}>{eq.site?.location || '—'}</td>
                <td>
                  <span className={`status-badge ${healthColors[eq.healthStatus]}`}>
                    {eq.healthStatus.charAt(0).toUpperCase() + eq.healthStatus.slice(1)}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button className="btn btn-ghost btn-icon btn-sm" title="View" onClick={() => navigate(`/equipment/${eq.id}`)}>
                      <Eye size={14} />
                    </button>
                    <button className="btn btn-ghost btn-icon btn-sm" title="Edit">
                      <Edit size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination">
          <span className="pagination-info">
            Showing {((page - 1) * perPage) + 1}–{Math.min(page * perPage, sorted.length)} of {sorted.length} equipment
          </span>
          <div className="pagination-controls">
            <button className="pagination-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={`pagination-btn ${page === i + 1 ? 'active' : ''}`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button className="pagination-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
