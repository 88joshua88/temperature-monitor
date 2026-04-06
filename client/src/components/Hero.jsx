import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-orb orb-1"></div>
        <div className="hero-orb orb-2"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Now live — Smart Energy for Everyone
        </div>

        <h1 className="hero-title">
          The Future of<br />
          <span className="gradient-text">Energy Exchange</span><br />
          is Here
        </h1>

        <p className="hero-subtitle">
          Energex.world connects buyers, sellers, and producers on a single
          intelligent platform. Trade energy smarter, monitor in real-time,
          and take control of your energy future.
        </p>

        <div className="hero-cta">
          <button className="btn-primary hero-btn-main">
            Get Started Free
            <span className="btn-arrow">→</span>
          </button>
          <button className="btn-outline hero-btn-demo">
            Watch Demo
            <span className="play-icon">▶</span>
          </button>
        </div>

        <div className="hero-social-proof">
          <div className="avatars">
            {['J', 'S', 'M', 'A', 'R'].map((letter, i) => (
              <div key={i} className="avatar" style={{ '--i': i }}>{letter}</div>
            ))}
          </div>
          <p><strong>2,400+</strong> businesses already on Energex</p>
        </div>
      </div>

      <div className="hero-dashboard">
        <div className="container">
          <div className="dashboard-card">
            <div className="dashboard-header">
              <span className="dash-title">Live Energy Dashboard</span>
              <span className="dash-live"><span className="live-dot"></span>Live</span>
            </div>
            <div className="dashboard-stats">
              <div className="dash-stat">
                <span className="dash-label">Current Rate</span>
                <span className="dash-value green">$0.087<span className="dash-unit">/kWh</span></span>
                <span className="dash-change up">+2.3%</span>
              </div>
              <div className="dash-stat">
                <span className="dash-label">Grid Load</span>
                <span className="dash-value blue">84.2<span className="dash-unit">%</span></span>
                <span className="dash-change down">-1.1%</span>
              </div>
              <div className="dash-stat">
                <span className="dash-label">Renewables</span>
                <span className="dash-value green">63<span className="dash-unit">%</span></span>
                <span className="dash-change up">+5.7%</span>
              </div>
              <div className="dash-stat">
                <span className="dash-label">Active Trades</span>
                <span className="dash-value purple">1,247</span>
                <span className="dash-change up">+128</span>
              </div>
            </div>
            <div className="dashboard-chart">
              {[40, 65, 45, 80, 60, 90, 70, 85, 75, 95, 65, 88].map((h, i) => (
                <div key={i} className="chart-bar" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
