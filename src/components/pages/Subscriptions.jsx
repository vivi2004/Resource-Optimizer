import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Sparkles, Plus, AppWindow } from 'lucide-react';

const formatCurrency = (value) => 
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const UtilGauge = ({ rate }) => {
  const percentage = Math.round(rate * 100);
  let color = 'var(--accent-success)';
  if (percentage < 40) color = 'var(--accent-danger)';
  else if (percentage < 70) color = 'var(--accent-warning)';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <div style={{ width: '60px', height: '6px', backgroundColor: 'var(--bg-card-hover)', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{ width: `${percentage}%`, height: '100%', backgroundColor: color, transition: 'width 0.3s ease' }}></div>
      </div>
      <span style={{ fontSize: '0.75rem', fontWeight: 600, color }}>{percentage}%</span>
    </div>
  );
};

const AddToolModal = ({ onClose, token, fetchSubscriptions }) => {
  const [formData, setFormData] = useState({ name: '', category: '', seats: '', active: '', costPerSeat: '', logo: '' });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({
          ...formData,
          seats: Number(formData.seats),
          active: Number(formData.active),
          costPerSeat: Number(formData.costPerSeat)
        })
      });
      if(res.ok) {
        await fetchSubscriptions();
        onClose();
      }
    } catch (err) {}
    setLoading(false);
  };

  return createPortal(
    <div className="modal-overlay">
      <div className="card add-tool-card" style={{ width: '550px', maxWidth: '100%', position: 'relative', margin: 'auto' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', color: 'var(--text-secondary)' }}><X size={20} /></button>
        <h2 style={{ marginBottom: '1.5rem' }}>Add New Tool</h2>
        <form onSubmit={onSubmit} className="auth-form" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label>Tool Name</label>
            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Figma" />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input required type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} placeholder="e.g. Design" />
          </div>
          <div className="md-grid-1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Total Seats</label>
              <input required type="number" min="1" value={formData.seats} onChange={e => setFormData({...formData, seats: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Active Seats</label>
              <input required type="number" min="0" value={formData.active} onChange={e => setFormData({...formData, active: e.target.value})} />
            </div>
          </div>
          <div className="form-group">
            <label>Cost / Seat / Month ($)</label>
            <input required type="number" min="0" value={formData.costPerSeat} onChange={e => setFormData({...formData, costPerSeat: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Logo Emoji</label>
            <input type="text" value={formData.logo} onChange={e => setFormData({...formData, logo: e.target.value})} placeholder="🎨" />
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            {loading ? 'Adding...' : 'Add Subscription'}
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
};

const ToolModal = ({ tool, onClose, showRec, setShowRec }) => {
  if (!tool) return null;

  return createPortal(
    <div className="modal-overlay">
      <div className="card" style={{ width: '500px', maxWidth: '90%', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--text-secondary)' }}>
          <X size={20} />
        </button>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
            {tool.logo || <AppWindow size={24} strokeWidth={1.5} />}
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>{tool.name} Review</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Category: {tool.category}</p>
          </div>
        </div>

        <div className="md-grid-1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-card-hover)', borderRadius: 'var(--radius-md)' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: '0.25rem' }}>Utilization</p>
            <UtilGauge rate={tool.utilizationRate} />
            <p style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>{tool.active} / {tool.seats} Active Seats</p>
          </div>
          <div style={{ padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: 'var(--radius-md)' }}>
            <p style={{ color: 'var(--accent-danger)', fontSize: '0.75rem', marginBottom: '0.25rem' }}>Monthly Waste</p>
            <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>{formatCurrency(tool.wastedCostMonthly)}</p>
          </div>
        </div>

        {!showRec ? (
          <button 
            className="btn" 
            style={{ width: '100%', background: 'linear-gradient(to right, #8B5CF6, #6366F1)', color: 'white' }}
            onClick={() => setShowRec(true)}
          >
            <Sparkles size={16} /> Generate AI Recommendation
          </button>
        ) : (
          <div className="fade-in" style={{ padding: '1rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', border: '1px solid var(--accent-primary)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
              <Sparkles size={16} /> <span>Recommendation</span>
            </div>
            <p style={{ fontSize: '0.875rem' }}>
              Based on usage patterns, downgrading {tool.wastedSeats} inactive users to a free viewer tier or cancelling them could save <strong>{formatCurrency(tool.wastedCostMonthly)}</strong> monthly.
            </p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

const Subscriptions = ({ calcData, selectedTool, setSelectedTool, showRec, setShowRec, token, fetchSubscriptions }) => {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="subscriptions-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">Subscriptions</h1>
          <p className="page-subtitle">Manage your SaaS portfolio and utilization</p>
        </div>
        <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => setShowAddModal(true)}>
          <Plus size={16} /> Add Subscription
        </button>
      </div>

      <div className="card table-container">
        {calcData.subscriptions.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <p>No subscriptions found. Start adding tools to analyze your portfolio.</p>
          </div>
        ) : (
          <table className="table" style={{ width: '100%', textAlign: 'left' }}>
            <thead>
              <tr>
                <th>Tool</th>
                <th>Category</th>
                <th>Seats (Active/Total)</th>
                <th>Utilization</th>
                <th>Monthly Cost</th>
                <th>Waste</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {calcData.subscriptions.map(tool => (
                <tr key={tool.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                        {tool.logo || <AppWindow size={18} strokeWidth={1.5} />}
                      </span>
                      <span style={{ fontWeight: 500 }}>{tool.name}</span>
                    </div>
                  </td>
                  <td><span className="badge" style={{ background: 'var(--bg-card-hover)', color: 'var(--text-secondary)' }}>{tool.category}</span></td>
                  <td><span style={{ color: 'var(--text-secondary)' }}>{tool.active} / {tool.seats}</span></td>
                  <td><UtilGauge rate={tool.utilizationRate} /></td>
                  <td>{formatCurrency(tool.totalCostMonthly)}</td>
                  <td style={{ color: tool.wastedCostMonthly > 0 ? 'var(--accent-danger)' : 'var(--text-secondary)' }}>
                    {tool.wastedCostMonthly > 0 ? formatCurrency(tool.wastedCostMonthly) : '-'}
                  </td>
                  <td>
                    <button className="btn btn-outline" onClick={() => {
                      setSelectedTool(tool);
                      setShowRec(false);
                    }}>
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedTool && (
        <ToolModal 
          tool={selectedTool} 
          onClose={() => setSelectedTool(null)}
          showRec={showRec}
          setShowRec={setShowRec}
        />
      )}

      {showAddModal && (
        <AddToolModal 
          onClose={() => setShowAddModal(false)} 
          token={token} 
          fetchSubscriptions={fetchSubscriptions} 
        />
      )}
    </div>
  );
};

export default Subscriptions;
