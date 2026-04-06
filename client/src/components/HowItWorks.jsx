import React from 'react';
import './HowItWorks.css';

const steps = [
  {
    number: '01',
    title: 'Create Your Account',
    description: 'Sign up in minutes. Tell us about your energy needs — whether you\'re a buyer, seller, producer, or all three.',
    icon: '👤',
  },
  {
    number: '02',
    title: 'Connect Your Assets',
    description: 'Link your smart meters, solar panels, batteries, or existing utility accounts via our plug-and-play integrations.',
    icon: '🔌',
  },
  {
    number: '03',
    title: 'Set Your Strategy',
    description: 'Define your pricing preferences, volume targets, and risk limits. Our smart engine handles the rest automatically.',
    icon: '⚙️',
  },
  {
    number: '04',
    title: 'Trade & Earn',
    description: 'Go live on the marketplace. Buy cheaper, sell smarter, and watch your energy costs drop and revenue grow.',
    icon: '📈',
  },
];

const HowItWorks = () => {
  return (
    <section className="hiw-section" id="how-it-works">
      <div className="container">
        <div className="hiw-header">
          <div className="section-label">How It Works</div>
          <h2 className="section-title">
            Up and running in<br />
            <span className="gradient-text">four simple steps</span>
          </h2>
          <p className="section-subtitle">
            No energy trading experience required. Energex handles the complexity
            so you can focus on what matters.
          </p>
        </div>

        <div className="hiw-steps">
          {steps.map((step, i) => (
            <div key={i} className="hiw-step">
              <div className="step-connector">
                <div className="step-number">{step.number}</div>
                {i < steps.length - 1 && <div className="connector-line"></div>}
              </div>
              <div className="step-content">
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
