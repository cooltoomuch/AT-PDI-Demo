import React from 'react';
import './DashboardStats.css';

export default function DashboardStats({ stats, loading, error }) {
  if (loading) {
    return (
      <div className="dashboard-stats loading">
        <p>Loading dashboard statistics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-stats error">
        <p>Error loading statistics: {error.message}</p>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Gifts Registered',
      value: stats.totalGifts,
      icon: '📋',
      color: 'blue'
    },
    {
      title: 'Approved Gifts',
      value: stats.approvedGifts,
      icon: '✅',
      color: 'green'
    },
    {
      title: 'Rejected Gifts',
      value: stats.rejectedGifts,
      icon: '❌',
      color: 'red'
    },
    {
      title: 'Pending Approval',
      value: stats.pendingApproval,
      icon: '⏳',
      color: 'orange'
    },
    {
      title: 'Gifts ≤ INR 5,000',
      value: stats.giftsUnder5000,
      icon: '💰',
      color: 'teal'
    },
    {
      title: 'Gifts > INR 5,000',
      value: stats.giftsOver5000,
      icon: '💎',
      color: 'purple'
    },
  ];

  return (
    <div className="dashboard-stats">
      <h2>Gift Compliance Dashboard</h2>
      <div className="stats-grid">
        {statCards.map((card, index) => (
          <div key={index} className={`stat-card ${card.color}`}>
            <div className="stat-icon">{card.icon}</div>
            <div className="stat-content">
              <h3>{card.value}</h3>
              <p>{card.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}