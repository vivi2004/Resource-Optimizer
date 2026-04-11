import React from 'react';
import { Check, ArrowDownToLine, XCircle, Settings } from 'lucide-react';

const formatCurrency = (value) => 
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const Recommendations = ({ recommendations, appliedRecs, setAppliedRecs, calcData }) => {

  const handleApply = (id) => {
    if (!appliedRecs.includes(id)) {
      setAppliedRecs([...appliedRecs, id]);
    }
  };

  const getIcon = (type) => {
    switch(type) {
      case 'downgrade': return <ArrowDownToLine size={20} className="text-warning" />;
      case 'cancel': return <XCircle size={20} className="text-danger" />;
      default: return <Settings size={20} className="text-primary" />;
    }
  };

  const getImpactColor = (impact) => {
    switch(impact) {
      case 'High': return 'var(--accent-danger)';
      case 'Medium': return 'var(--accent-warning)';
      case 'Low': return 'var(--accent-success)';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <div className="recommendations-page">
      <div className="page-header" style={{ marginBottom: '1rem' }}>
        <div>
          <h1 className="page-title">Recommendations</h1>
          <p className="page-subtitle">Actionable insights to reduce waste and optimize spend</p>
        </div>
        <div className="header-actions" style={{ textAlign: 'right' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Potential Savings</p>
          <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-success)' }}>
            {formatCurrency(calcData.potentialSavingsMonthly)} / mo
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div className="badge badge-success" style={{ padding: '0.5rem 1rem' }}>
          {appliedRecs.length} Applied
        </div>
        <div className="badge" style={{ backgroundColor: 'var(--bg-card-hover)', color: 'var(--text-primary)', padding: '0.5rem 1rem' }}>
          {recommendations.length - appliedRecs.length} Pending
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {recommendations.map(rec => {
          const isApplied = appliedRecs.includes(rec.id);
          
          return (
            <div key={rec.id} className="card" style={{ display: 'flex', flexDirection: 'column', opacity: isApplied ? 0.6 : 1, transition: 'opacity 0.3s' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {getIcon(rec.type)}
                  <span style={{ fontWeight: 600 }}>{rec.toolName}</span>
                </div>
                <span className="badge" style={{ 
                  backgroundColor: `rgba(${getImpactColor(rec.impact) === 'var(--accent-danger)' ? '239, 68, 68' : getImpactColor(rec.impact) === 'var(--accent-warning)' ? '245, 158, 11' : '16, 185, 129'}, 0.1)`, 
                  color: getImpactColor(rec.impact)
                }}>
                  {rec.impact} Impact
                </span>
              </div>
              
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{rec.title}</h3>
              
              <div style={{ marginTop: 'auto', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>Savings</p>
                  <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-success)' }}>{formatCurrency(rec.savings)}<span style={{fontSize: '0.75rem', fontWeight: 400}}>/mo</span></p>
                </div>
                
                <button 
                  className={`btn ${isApplied ? 'btn-outline' : 'btn-primary'}`}
                  onClick={() => handleApply(rec.id)}
                  disabled={isApplied}
                >
                  {isApplied ? <><Check size={16} /> Applied</> : 'Apply Action'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Recommendations;
