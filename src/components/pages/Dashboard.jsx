import React from 'react';
import { DollarSign, AlertTriangle, TrendingDown, Target } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const formatCurrency = (value) => 
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

const Dashboard = ({ calcData, companyData }) => {
  const wasteData = calcData.subscriptions
    .map(tool => ({ name: tool.name, waste: tool.wastedCostMonthly }))
    .sort((a, b) => b.waste - a.waste)
    .slice(0, 5); // top 5 worst offenders

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Resource Optimizer</h1>
          <p className="page-subtitle">{companyData.name} • Annual Budget: {formatCurrency(companyData.annualBudget)}</p>
        </div>
      </div>

      {calcData.subscriptions.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', marginTop: '2rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👋</div>
          <h2>Welcome to your Optimizer!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', marginTop: '0.5rem' }}>
            Your dashboard is currently empty. Start by adding your company's SaaS tools to see real-time insights, waste analysis, and AI recommendations.
          </p>
          <button 
            className="btn btn-primary" 
            onClick={() => setCurrentPage('subscriptions')}
          >
            Go to Subscriptions to Add Tools
          </button>
        </div>
      ) : (
        <>
          <div className="metric-cards-grid">
        <div className="card metric-card danger">
          <div className="metric-card-header">
            <span className="metric-card-title">Monthly Waste</span>
            <DollarSign className="metric-card-icon" />
          </div>
          <div className="metric-card-value">{formatCurrency(calcData.totalWasteMonthly)}</div>
        </div>

        <div className="card metric-card warning">
          <div className="metric-card-header">
            <span className="metric-card-title">Tools at Risk (&lt;40% util)</span>
            <AlertTriangle className="metric-card-icon" />
          </div>
          <div className="metric-card-value">{calcData.toolsAtRisk}</div>
        </div>

        <div className="card metric-card success">
          <div className="metric-card-header">
            <span className="metric-card-title">Potential Monthly Savings</span>
            <TrendingDown className="metric-card-icon" />
          </div>
          <div className="metric-card-value">{formatCurrency(calcData.potentialSavingsMonthly)}</div>
        </div>

        <div className="card metric-card">
          <div className="metric-card-header">
            <span className="metric-card-title">Total Annual Spend</span>
            <Target className="metric-card-icon" />
          </div>
          <div className="metric-card-value">{formatCurrency(calcData.totalSpendAnnual)}</div>
        </div>
      </div>

      <div className="md-grid-1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        
        {/* Category Spend Chart */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Annual Spend by Category</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={calcData.categorySpend}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {calcData.categorySpend.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: 'var(--bg-card-hover)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Waste Chart */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Top Waste by Tool (Monthly)</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wasteData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  cursor={{ fill: 'var(--bg-card-hover)' }}
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: 'var(--bg-card-hover)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                />
                <Bar dataKey="waste" fill="var(--accent-danger)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
