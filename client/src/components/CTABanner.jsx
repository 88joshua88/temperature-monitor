import React from 'react';
import './CTABanner.css';

const CTABanner = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-card">
          <div className="cta-orb"></div>
          <div className="cta-content">
            <div className="section-label">Get Started Today</div>
            <h2 className="cta-title">
              Ready to power up your<br />
              <span className="gradient-text">energy strategy?</span>
            </h2>
            <p className="cta-subtitle">
              Join 2,400+ businesses already trading smarter on Energex.world.
              No contracts. No setup fees. Cancel anytime.
            </p>
            <div className="cta-actions">
              <button className="btn-primary cta-btn-main">
                Start Free Trial
                <span>→</span>
              </button>
              <button className="btn-outline cta-btn-contact">Talk to Sales</button>
            </div>
            <p className="cta-note">Free 30-day trial · No credit card required · Setup in minutes</p>
          </div>
          <div className="cta-visual">
            <div className="cta-metric">
              <span className="metric-value gradient-text">34%</span>
              <span className="metric-label">Avg. cost reduction</span>
            </div>
            <div className="cta-metric">
              <span className="metric-value gradient-text">3x</span>
              <span className="metric-label">Revenue growth</span>
            </div>
            <div className="cta-metric">
              <span className="metric-value gradient-text">30 days</span>
              <span className="metric-label">To see results</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
