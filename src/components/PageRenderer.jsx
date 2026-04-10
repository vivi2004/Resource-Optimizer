import React from 'react';
import Dashboard from './pages/Dashboard';
import Subscriptions from './pages/Subscriptions';
import Recommendations from './pages/Recommendations';
import WasteReport from './pages/WasteReport';

const PageRenderer = (props) => {
  const { currentPage, isLoading } = props;

  if (isLoading) {
    return (
      <div className="loading-state fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <div className="skeleton" style={{ width: '200px', height: '40px' }}></div>
        </div>
        <div className="metric-cards-grid">
          {[1,2,3,4].map(i => (
             <div key={i} className="card skeleton" style={{ height: '120px' }}></div>
          ))}
        </div>
        <div className="card skeleton" style={{ height: '400px', marginTop: '2rem' }}></div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard {...props} />;
      case 'subscriptions':
        return <Subscriptions {...props} />;
      case 'recommendations':
        return <Recommendations {...props} />;
      case 'waste_report':
        return <WasteReport {...props} />;
      default:
        return <Dashboard {...props} />;
    }
  };

  return (
    <div className="fade-in">
      {renderPage()}
    </div>
  );
};

export default PageRenderer;
