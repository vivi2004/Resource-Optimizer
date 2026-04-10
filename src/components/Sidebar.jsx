import React from 'react';
import { LayoutDashboard, CreditCard, AlertCircle, FileText } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'subscriptions', label: 'Subscriptions', icon: CreditCard },
  { id: 'recommendations', label: 'Recommendations', icon: AlertCircle },
  { id: 'waste_report', label: 'Waste Report', icon: FileText },
];

const Sidebar = ({ currentPage, setCurrentPage }) => {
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
          <div className="avatar">JD</div>
          <div className="user-details">
            <p className="user-name">Jane Doe</p>
            <p className="user-role">IT Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
