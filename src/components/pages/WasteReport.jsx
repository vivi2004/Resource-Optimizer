import React from 'react';
import { Printer } from 'lucide-react';

const formatCurrency = (value) => 
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const WasteReport = ({ calcData }) => {

  const handlePrint = () => {
    window.print();
  };

  const highWasteTools = calcData.subscriptions
    .filter(t => t.wastedCostMonthly > 0)
    .sort((a,b) => b.wastedCostMonthly - a.wastedCostMonthly);

  return (
    <div className="waste-report-page">
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">Waste Report</h1>
          <p className="page-subtitle">Detailed breakdown of underutilized resources</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={handlePrint}>
            <Printer size={16} /> Print Report
          </button>
        </div>
      </div>

      <div className="report-container" style={{ backgroundColor: '#fff', color: '#000', padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem', borderBottom: '2px solid #eee', paddingBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#000' }}>Resource Waste Audit</h2>
          <p style={{ color: '#666' }}>Generated automatically by OptiSaaS</p>
        </div>
        
        <div className="md-flex-col" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem' }}>
          <div>
            <p style={{ color: '#666', fontSize: '0.875rem' }}>Total Monthly Waste</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#e63946' }}>{formatCurrency(calcData.totalWasteMonthly)}</p>
          </div>
          <div>
            <p style={{ color: '#666', fontSize: '0.875rem' }}>Total Annual Waste</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#e63946' }}>{formatCurrency(calcData.totalWasteAnnual)}</p>
          </div>
          <div>
            <p style={{ color: '#666', fontSize: '0.875rem' }}>Tools Requiring Review</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#fb8500' }}>{calcData.toolsAtRisk}</p>
          </div>
        </div>

        <h3 style={{ fontSize: '1.25rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: '#000' }}>
          Itemized Waste Breakdown
        </h3>
        
        <div className="table-container">
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', color: '#333' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ccc' }}>
              <th style={{ padding: '0.75rem', fontWeight: 600 }}>Tool</th>
              <th style={{ padding: '0.75rem', fontWeight: 600 }}>Category</th>
              <th style={{ padding: '0.75rem', fontWeight: 600 }}>Inactive Seats</th>
              <th style={{ padding: '0.75rem', fontWeight: 600 }}>Mo. Waste</th>
              <th style={{ padding: '0.75rem', fontWeight: 600 }}>Ann. Waste</th>
            </tr>
          </thead>
          <tbody>
            {highWasteTools.map(tool => (
              <tr key={tool.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.25rem' }}>{tool.logo}</span>
                  {tool.name}
                </td>
                <td style={{ padding: '0.75rem' }}>{tool.category}</td>
                <td style={{ padding: '0.75rem' }}>{tool.wastedSeats} out of {tool.seats}</td>
                <td style={{ padding: '0.75rem', color: '#e63946', fontWeight: 500 }}>{formatCurrency(tool.wastedCostMonthly)}</td>
                <td style={{ padding: '0.75rem', color: '#e63946', fontWeight: 500 }}>{formatCurrency(tool.wastedCostAnnual)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        
        <div style={{ marginTop: '4rem', color: '#888', fontSize: '0.875rem', textAlign: 'center' }}>
          This report is strictly confidential. Data calculated based on current seat allocations vs active usage over the last 30 days.
        </div>
      </div>
    </div>
  );
};

export default WasteReport;
