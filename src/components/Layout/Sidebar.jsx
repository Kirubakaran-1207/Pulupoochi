import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import {
  LayoutDashboard, Truck, ClipboardCheck, BarChart3,
  TrendingUp, Bell, AlertTriangle, FileText,
  Sun, Moon, ChevronLeft, ChevronRight, Gauge, Layers
} from 'lucide-react';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard', section: 'main' },
  { path: '/fleet', icon: Truck, label: 'Fleet Management', section: 'main' },
  { path: '/consumer-requests', icon: Layers, label: 'Consumer Requests', badge: 4, section: 'main' },
  { path: '/check-in-out', icon: ClipboardCheck, label: 'Geofence Check-In / Out', section: 'main' },
  { path: '/analytics', icon: BarChart3, label: 'Usage Analytics', section: 'analytics' },
  { path: '/forecast', icon: TrendingUp, label: 'Demand Forecast', section: 'analytics' },
  { path: '/alerts', icon: Bell, label: 'Alerts', badge: 5, section: 'monitoring' },
  { path: '/anomalies', icon: AlertTriangle, label: 'Anomaly Detection', section: 'monitoring' },
  { path: '/reports', icon: FileText, label: 'Reports', section: 'reports' },
];

const sections = {
  main: 'Operations',
  analytics: 'Analytics',
  monitoring: 'Monitoring',
  reports: 'Reports',
};

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const grouped = {};
  navItems.forEach(item => {
    if (!grouped[item.section]) grouped[item.section] = [];
    grouped[item.section].push(item);
  });

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Gauge size={20} />
        </div>
        <div className="logo-text">
          <span className="logo-title">CAT RentalEdge</span>
          <span className="logo-subtitle">Smart Tracking</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {Object.entries(grouped).map(([section, items]) => (
          <div key={section}>
            <div className="sidebar-section-title">{sections[section]}</div>
            {items.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                end={item.path === '/'}
              >
                <item.icon className="nav-icon" size={20} />
                <span className="nav-label">{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item" onClick={toggleTheme} style={{ width: '100%', border: 'none', background: 'transparent' }}>
          {theme === 'dark' ? <Sun size={20} className="nav-icon" /> : <Moon size={20} className="nav-icon" />}
          <span className="nav-label">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <button className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </aside>
  );
}
