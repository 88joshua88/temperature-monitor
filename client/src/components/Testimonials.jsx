import React from 'react';
import './Testimonials.css';

const testimonials = [
  {
    quote: "Energex cut our electricity procurement costs by 34% in the first quarter. The real-time dashboard is incredibly intuitive and our team adopted it instantly.",
    name: "Sarah Mitchell",
    title: "Energy Director, GreenCore Industries",
    initials: "SM",
    stars: 5,
  },
  {
    quote: "As a solar farm operator, I needed a smarter way to sell excess generation. Energex's P2P marketplace connected me with 12 new corporate buyers within the first month.",
    name: "David Okonkwo",
    title: "CEO, SolarEdge Africa",
    initials: "DO",
    stars: 5,
  },
  {
    quote: "The REC trading tools and compliance reporting have saved our sustainability team dozens of hours every month. This is exactly what the market needed.",
    name: "Priya Sharma",
    title: "Head of ESG, Vertex Capital",
    initials: "PS",
    stars: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <div className="section-label">Testimonials</div>
          <h2 className="section-title">
            Trusted by energy leaders<br />
            <span className="gradient-text">around the world</span>
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="stars">
                {'★'.repeat(t.stars)}
              </div>
              <blockquote className="testimonial-quote">"{t.quote}"</blockquote>
              <div className="testimonial-author">
                <div className="author-avatar">{t.initials}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-title">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
