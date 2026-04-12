import React from 'react';
import { LayoutDashboard, CreditCard, AlertCircle, FileText, LogOut } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'subscriptions', label: 'Subscriptions', icon: CreditCard },
  { id: 'recommendations', label: 'Recommendations', icon: AlertCircle },
  { id: 'waste_report', label: 'Waste Report', icon: FileText },
];

const Sidebar = ({ currentPage, setCurrentPage, onLogout, companyName }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo-placeholder"></div>
        <h2>OptiSaaS</h2>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              <Icon className="nav-icon" size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">{(companyName || 'C')[0].toUpperCase()}</div>
          <div className="user-details">
            <p className="user-name">{companyName}</p>
            <p className="user-role">SaaS Admin</p>
          </div>
          <button className="logout-btn" onClick={onLogout} title="Logout">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
