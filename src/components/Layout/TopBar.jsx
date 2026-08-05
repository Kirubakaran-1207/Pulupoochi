import { Search, Bell, ChevronDown } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/': 'Dashboard Overview',
  '/fleet': 'Fleet Management',
  '/consumer-requests': 'Consumer Equipment Requests',
  '/equipment': 'Equipment Details',
  '/check-in-out': 'Geofence Check-In / Check-Out',
  '/analytics': 'Usage Analytics',
  '/forecast': 'Demand Forecast',
  '/alerts': 'Alerts & Notifications',
  '/anomalies': 'Anomaly Detection',
  '/reports': 'Reports',
};

export default function TopBar() {
  const location = useLocation();
  const pathKey = location.pathname.startsWith('/equipment') ? '/equipment' : location.pathname;
  const title = pageTitles[pathKey] || 'Dashboard';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div>
          <div className="topbar-title">{title}</div>
          <div className="topbar-breadcrumb">CAT RentalEdge / {title}</div>
        </div>
      </div>

      <div className="topbar-search">
        <Search className="search-icon" size={16} />
        <input type="text" placeholder="Search equipment, sites, operators..." />
      </div>

      <div className="topbar-right">
        <button className="topbar-icon-btn">
          <Bell size={20} />
          <span className="badge">5</span>
        </button>

        <div className="topbar-profile">
          <div className="topbar-avatar">JD</div>
          <div className="topbar-profile-info">
            <span className="topbar-profile-name">John Dealer</span>
            <span className="topbar-profile-role">CAT Dealer Admin</span>
          </div>
          <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
        </div>
      </div>
    </header>
  );
}
