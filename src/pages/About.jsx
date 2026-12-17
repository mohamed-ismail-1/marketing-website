import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

function About() {
  const teamMembers = [
    {
      id: 1,
      name: 'Aarav Sharma',
      role: 'Founder & CEO',
      bio: '12+ years scaling SaaS and e-commerce brands through performance marketing.',
      initials: 'AS',
    },
    {
      id: 2,
      name: 'Priya Nair',
      role: 'Head of SEO & Content',
      bio: 'Specializes in organic search growth and high-converting content ecosystems.',
      initials: 'PN',
    },
    {
      id: 3,
      name: 'Rohan Verma',
      role: 'Paid Media Director',
      bio: 'Managed over $15M in profitable Google and Meta ad spend across global markets.',
      initials: 'RV',
    },
  ];

  return (
    <div className="about-page">
      {/* Header Banner */}
      <section className="about-hero">
        <span className="about-badge">Who We Are</span>
        <h1>
          We Turn Ambition Into <span>Predictable Revenue</span>
        </h1>
        <p>
          GrowthPulse was founded on a simple belief: marketing shouldn't be
          guesswork. Every campaign we launch is backed by clear data, sharp
          creative, and measurable ROI.
        </p>
      </section>

      {/* Our Story & Mission Split */}
      <section className="story-section">
        <div className="story-content">
          <h2>Our Story</h2>
          <p>
            Started in 2020 by a small team of performance marketers and data
            analysts, GrowthPulse has grown into a full-service digital growth
            partner for over 250 businesses worldwide.
          </p>
          <p>
            Instead of vanity metrics like impressions and clicks, we focus on
            what actually moves the needle—customer acquisition cost, lifetime
            value, and bottom-line revenue.
          </p>
        </div>

        <div className="mission-card">
          <h3>Our Core Mission</h3>
          <p>
            "To empower growing companies with transparent, data-driven
            marketing systems that scale sustainably."
          </p>
          <div className="mission-highlights">
            <span>✓ 100% Transparent Reporting</span>
            <span>✓ Dedicated Growth Strategists</span>
            <span>✓ No Long-Term Lock-In Contracts</span>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section">
        <div className="section-heading">
          <h2>Principles That Guide Us</h2>
          <p>The standards we bring to every client partnership.</p>
        </div>

        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">📊</div>
            <h3>Data Over Guesswork</h3>
            <p>
              Every creative and budget decision is validated through real-time
              analytics and A/B testing.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">🤝</div>
            <h3>Radical Transparency</h3>
            <p>
              You own your ad accounts, your data, and full visibility into how
              every dollar performs.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">⚡</div>
            <h3>Agile Execution</h3>
            <p>
              Digital markets move fast. We test, iterate, and optimize weekly to
              stay ahead of trends.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="team-section">
        <div className="section-heading">
          <h2>Meet the Leadership</h2>
          <p>The strategists behind your next growth milestone.</p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-card">
              <div className="avatar-circle">{member.initials}</div>
              <h3>{member.name}</h3>
              <span className="team-role">{member.role}</span>
              <p>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="about-cta">
        <h2>Want to see how we can help your business grow?</h2>
        <div className="about-cta-buttons">
          <Link to="/service" className="btn-primary">
            View Our Services
          </Link>
          <Link to="/contact" className="btn-secondary">
            Talk to Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;
