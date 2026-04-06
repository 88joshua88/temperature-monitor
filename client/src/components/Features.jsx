import React from 'react';
import './Features.css';

const features = [
  {
    icon: '⚡',
    title: 'Real-Time Energy Trading',
    description: 'Execute energy trades instantly with live pricing across global markets. Access bid/ask spreads, order books, and automated matching in milliseconds.',
    tag: 'Trading',
    color: 'blue',
  },
  {
    icon: '📊',
    title: 'Smart Analytics Dashboard',
    description: 'Visualize your energy portfolio, consumption patterns, and market trends with AI-powered insights that help you make better decisions, faster.',
    tag: 'Analytics',
    color: 'green',
  },
  {
    icon: '🌱',
    title: 'Renewable Energy Certificates',
    description: 'Buy, sell, and retire RECs with full blockchain-backed traceability. Prove your sustainability commitments to stakeholders with verified green energy.',
    tag: 'Sustainability',
    color: 'green',
  },
  {
    icon: '🔗',
    title: 'Grid Integration API',
    description: 'Connect your meters, inverters, and energy assets directly to Energex via our open API. Automate dispatch, arbitrage, and demand response programs.',
    tag: 'Integration',
    color: 'purple',
  },
  {
    icon: '🛡️',
    title: 'Risk Management Tools',
    description: 'Hedge exposure, set price alerts, and model future energy costs with our built-in risk engine. Protect your margins against market volatility.',
    tag: 'Risk',
    color: 'orange',
  },
  {
    icon: '🤝',
    title: 'P2P Energy Marketplace',
    description: 'Connect directly with local generators and buyers. Negotiate bilateral contracts, set your own terms, and trade without intermediaries.',
    tag: 'Marketplace',
    color: 'blue',
  },
];

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="features-header">
          <div className="section-label">Platform Features</div>
          <h2 className="section-title">
            Everything you need to<br />
            <span className="gradient-text">trade energy smarter</span>
          </h2>
          <p className="section-subtitle">
            A complete suite of tools built for energy professionals, utilities,
            businesses, and independent producers.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className={`feature-card color-${feature.color}`}>
              <div className="feature-icon-wrap">
                <span className="feature-icon">{feature.icon}</span>
              </div>
              <span className={`feature-tag tag-${feature.color}`}>{feature.tag}</span>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
              <span className="feature-link">Learn more →</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
