import React, { useEffect, useState, useMemo } from 'react';
import { GiftRegistryService } from './services/GiftRegistryService.js';
import DashboardStats from './components/DashboardStats.jsx';
import './app.css';

export default function GiftComplianceDashboard() {
  const service = useMemo(() => new GiftRegistryService(), []);
  const [stats, setStats] = useState({
    totalGifts: 0,
    approvedGifts: 0,
    rejectedGifts: 0,
    giftsUnder5000: 0,
    giftsOver5000: 0,
    pendingApproval: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, [service]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const dashboardStats = await service.getDashboardStats();
      setStats(dashboardStats);
    } catch (err) {
      setError(err);
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const refreshData = () => {
    loadDashboardData();
  };

  return (
    <div className="gift-compliance-app">
      <header className="app-header">
        <h1>🎁 Gift Registration & Compliance Tracker</h1>
        <p>Monitor and track gift registrations for audit compliance</p>
        <button 
          onClick={refreshData} 
          className="refresh-button"
          disabled={loading}
        >
          🔄 {loading ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </header>

      <main className="app-content">
        <DashboardStats 
          stats={stats} 
          loading={loading} 
          error={error} 
        />
        
        {!loading && !error && (
          <div className="compliance-summary">
            <h3>Compliance Summary</h3>
            <div className="summary-cards">
              <div className="summary-card">
                <h4>Approval Rate</h4>
                <p className="percentage">
                  {stats.totalGifts > 0 
                    ? Math.round((stats.approvedGifts / stats.totalGifts) * 100)
                    : 0}%
                </p>
              </div>
              <div className="summary-card">
                <h4>High Value Gifts</h4>
                <p className="percentage">
                  {stats.totalGifts > 0 
                    ? Math.round((stats.giftsOver5000 / stats.totalGifts) * 100)
                    : 0}%
                </p>
              </div>
              <div className="summary-card">
                <h4>Pending Actions</h4>
                <p className={`count ${stats.pendingApproval > 0 ? 'attention' : ''}`}>
                  {stats.pendingApproval}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Last updated: {new Date().toLocaleString()}</p>
        <p>Gift Registration Application for Compliance and Audit</p>
      </footer>
    </div>
  );
}