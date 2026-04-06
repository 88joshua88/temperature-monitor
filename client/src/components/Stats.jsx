import React from 'react';
import './Stats.css';

const stats = [
  { value: '$2.4B+', label: 'Energy Traded', icon: '💰' },
  { value: '180+', label: 'Countries Connected', icon: '🌍' },
  { value: '98.9%', label: 'Platform Uptime', icon: '⚡' },
  { value: '2,400+', label: 'Active Businesses', icon: '🏢' },
];

const Stats = () => {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-value gradient-text">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
