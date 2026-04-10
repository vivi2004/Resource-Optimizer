import React, { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import PageRenderer from './components/PageRenderer';
import { mockSubscriptions, mockCompany, mockRecommendations } from './data/mockData';
import './App.css';

function App() {
  // 5 Core State Variables
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedTool, setSelectedTool] = useState(null);
  const [appliedRecs, setAppliedRecs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showRec, setShowRec] = useState(false);

  // App first load fake delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Calculation Engine (useMemo)
  const calcData = useMemo(() => {
    let totalWaste = 0;
    let toolsAtRiskCounter = 0;
    let categorySpendMap = {};
    let potentialSavings = 0;

    const enrichedSubscriptions = mockSubscriptions.map(tool => {
      const utilizationRate = tool.active / tool.seats;
      const wastedSeats = tool.seats - tool.active;
      // Convert monthly per seat to rough annual waste if necessary, or keep it monthly. 
      // Let's assume cost is monthly, so we multiply by 12 for annual waste if company budget is annual.
      // Let's just track monthly for simplicity, multiplied by 12 for annual metrics if requested. 
      const wastedCostMonthly = wastedSeats * tool.costPerSeat;
      const wastedCostAnnual = wastedCostMonthly * 12;
      const totalCostMonthly = tool.seats * tool.costPerSeat;
      
      totalWaste += wastedCostMonthly; // using monthly for the main waste metric
      if (utilizationRate < 0.4) {
        toolsAtRiskCounter++;
      }
      
      if (!categorySpendMap[tool.category]) {
        categorySpendMap[tool.category] = 0;
      }
      categorySpendMap[tool.category] += (totalCostMonthly * 12); // annualizing category spend

      return {
        ...tool,
        utilizationRate,
        wastedSeats,
        wastedCostMonthly,
        wastedCostAnnual,
        totalCostMonthly,
        totalCostAnnual: totalCostMonthly * 12,
      };
    });

    // Potential savings from unapplied recommendations
    mockRecommendations.forEach(rec => {
      if (!appliedRecs.includes(rec.id)) {
        potentialSavings += rec.savings; // monthly potential savings
      }
    });

    // Formatting category spend for charts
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
  }, [appliedRecs]); // Recalculates when appliedRecs changes, modifying potential savings

  return (
    <div className="app-container">
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
      />
      <div className="main-content">
        <PageRenderer 
          currentPage={currentPage}
          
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
          companyData={mockCompany}
          recommendations={mockRecommendations}
        />
      </div>
    </div>
  );
}

export default App;
