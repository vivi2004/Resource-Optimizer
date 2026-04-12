import React, { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import PageRenderer from './components/PageRenderer';
import Login from './components/pages/Login';
import Signup from './components/pages/Signup';
import './App.css';

// We provide some static mock recommendations since the backend doesn't have a recommendations model yet,
// but they can be inferred from actual tools down the line. We keep the mock recs for the UI.
import { mockRecommendations } from './data/mockData';

function App() {
  // Auth State
  const [authMetadata, setAuthMetadata] = useState(null);
  
  // App State
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedTool, setSelectedTool] = useState(null);
  const [appliedRecs, setAppliedRecs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showRec, setShowRec] = useState(false);
  
  // Dynamic Data State
  const [subscriptions, setSubscriptions] = useState([]);
  
  // Hash routing for auth
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Check Local Storage on init
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (savedToken && savedUser && savedUser !== 'undefined') {
      try {
        setAuthMetadata({ token: savedToken, user: JSON.parse(savedUser) });
      } catch (e) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
    }
  }, []);

  // Handle Auth metadata changes
  useEffect(() => {
    if (authMetadata) {
      localStorage.setItem('token', authMetadata.token);
      localStorage.setItem('user', JSON.stringify(authMetadata.user));
      fetchSubscriptions();
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setSubscriptions([]);
    }
  }, [authMetadata]);

  const fetchSubscriptions = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/subscriptions', {
        headers: { 'Authorization': `Bearer ${authMetadata.token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSubscriptions(data);
      } else {
        if(res.status === 401) setAuthMetadata(null); // Invalid token
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setIsLoading(false), 600);
    }
  };

  const handleLogout = () => {
    setAuthMetadata(null);
  };

  // Calculation Engine
  const calcData = useMemo(() => {
    let totalWaste = 0;
    let toolsAtRiskCounter = 0;
    let categorySpendMap = {};
    let potentialSavings = 0;

    const enrichedSubscriptions = subscriptions.map(tool => {
      const utilizationRate = tool.active / tool.seats;
      const wastedSeats = tool.seats - tool.active;
      const wastedCostMonthly = wastedSeats * tool.costPerSeat;
      const totalCostMonthly = tool.seats * tool.costPerSeat;
      
      totalWaste += wastedCostMonthly; 
      if (utilizationRate < 0.4) {
        toolsAtRiskCounter++;
      }
      
      if (!categorySpendMap[tool.category]) {
        categorySpendMap[tool.category] = 0;
      }
      categorySpendMap[tool.category] += (totalCostMonthly * 12);

      return {
        ...tool,
        id: tool._id, // Map mongodb ID
        utilizationRate,
        wastedSeats,
        wastedCostMonthly,
        wastedCostAnnual: wastedCostMonthly * 12,
        totalCostMonthly,
        totalCostAnnual: totalCostMonthly * 12,
      };
    });

    mockRecommendations.forEach(rec => {
      if (!appliedRecs.includes(rec.id)) {
        potentialSavings += rec.savings;
      }
    });

    const categorySpendArray = Object.keys(categorySpendMap).map(key => ({
      name: key,
      value: categorySpendMap[key]
    })).sort((a,b) => b.value - a.value);

    return {
      subscriptions: enrichedSubscriptions,
      totalWasteMonthly: totalWaste,
      totalWasteAnnual: Math.round(totalWaste * 12),
      toolsAtRisk: toolsAtRiskCounter,
      potentialSavingsMonthly: potentialSavings,
      potentialSavingsAnnual: Math.round(potentialSavings * 12),
      categorySpend: categorySpendArray,
      totalSpendAnnual: enrichedSubscriptions.reduce((acc, curr) => acc + curr.totalCostAnnual, 0)
    };
  }, [appliedRecs, subscriptions]);

  // Auth Routing
  if (!authMetadata) {
    if (hash === '#signup') return <Signup setAuthMetadata={setAuthMetadata} />;
    return <Login setAuthMetadata={setAuthMetadata} />;
  }

  return (
    <div className="app-container">
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onLogout={handleLogout}
        companyName={authMetadata.user.companyName}
      />
      <div className="main-content">
        <PageRenderer 
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          
          // State and Setters
          selectedTool={selectedTool}
          setSelectedTool={setSelectedTool}
          appliedRecs={appliedRecs}
          setAppliedRecs={setAppliedRecs}
          isLoading={isLoading}
          showRec={showRec}
          setShowRec={setShowRec}
          
          // Data and Calc Results
          calcData={calcData}
          companyData={{ name: authMetadata.user.companyName, annualBudget: authMetadata.user.annualBudget }}
          recommendations={mockRecommendations}
          token={authMetadata.token}
          fetchSubscriptions={fetchSubscriptions}
        />
      </div>
    </div>
  );
}

export default App;
