import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import Explorevehiclecategories from './Explorevehiclecategories';

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">Data-Driven Digital Marketing</span>
          <h1 className="hero-title">
            Scale Your Brand With <span>Measurable Growth</span>
          </h1>
          <h2>Aug-batch demo project</h2>
          <p className="hero-subtitle">
            We help ambitious businesses turn clicks into loyal customers through
            high-converting campaigns, SEO, and performance marketing.
          </p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn-primary">
              Get a Free Audit
            </Link>
            <Link to="/service" className="btn-secondary">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
      <Explorevehiclecategories />
      {/* Metrics / Social Proof Section */}
      <section className="stats-section">
        <div className="stat-item">
          <h2>250+</h2>
          <p>Clients Scaled</p>
        </div>
        <div className="stat-item">
          <h2>3.8x</h2>
          <p>Average ROI</p>
        </div>
        <div className="stat-item">
          <h2>$45M+</h2>
          <p>Revenue Generated</p>
        </div>
      </section>

      {/* Core Services Preview */}
      <section className="services-preview">
        <div className="section-header">
          <h2>What We Do Best</h2>
          <p>Tailored marketing strategies built around your revenue goals.</p>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="card-icon">📈</div>
            <h3>Search Engine Optimization</h3>
            <p>
              Rank higher on Google and capture high-intent organic traffic that
              converts consistently.
            </p>
          </div>

          <div className="service-card">
            <div className="card-icon">🎯</div>
            <h3>Paid Acquisition (PPC)</h3>
            <p>
              Maximize your ad spend across Google, Meta, and LinkedIn with
              precision targeting.
            </p>
          </div>

          <div className="service-card">
            <div className="card-icon">✍️</div>
            <h3>Content & Brand Strategy</h3>
            <p>
              Build lasting authority with compelling storytelling and
              conversion-focused copy.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="cta-banner">
        <h2>Ready to accelerate your growth?</h2>
        <p>Book a 15-minute strategy call with our marketing specialists today.</p>
        <Link to="/contact" className="btn-light">
          Schedule Your Call
        </Link>
      </section>
    </div>
  );
}

export default Home;
