
import React from 'react';
import { Link } from 'react-router-dom';
import './Service.css';

function Service() {

  const services = [
    {
      id: 1,
      icon: '📈',
      number: '01',
      title: 'Search Engine Optimization',
      description: 'Improve your online visibility, attract quality organic traffic and achieve higher search engine rankings.',
      deliverables: [
        'Technical Website Audits',
        'Keyword & Competitor Research',
        'On-Page SEO Optimization',
        'Monthly Performance Reports',
      ],
    },
    {
      id: 2,
      icon: '🎯',
      number: '02',
      title: 'Paid Advertising',
      description: 'Reach your ideal audience through strategic advertising campaigns designed to generate measurable results.',
      deliverables: [
        'Google & Social Media Ads',
        'Campaign Setup & Management',
        'Ad Creative & A/B Testing',
        'Conversion Tracking',
      ],
    },
    {
      id: 3,
      icon: '✍️',
      number: '03',
      title: 'Content & Branding',
      description: 'Build a powerful brand identity with meaningful content that attracts, engages and converts your audience.',
      deliverables: [
        'Content Strategy',
        'SEO Blog Writing',
        'Landing Page Copywriting',
        'Email Marketing',
      ],
    },
    {
      id: 4,
      icon: '📊',
      number: '04',
      title: 'Conversion Optimization',
      description: 'Transform more website visitors into customers through smart design, user experience and data-driven improvements.',
      deliverables: [
        'User Experience Analysis',
        'Conversion Funnel Analysis',
        'A/B Testing',
        'Website Performance Optimization',
      ],
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Discover',
      description: 'We understand your business, analyze your goals and identify opportunities for growth.',
      icon: '🔍',
    },
    {
      number: '02',
      title: 'Strategize',
      description: 'Our team develops a customized strategy and launches campaigns focused on your objectives.',
      icon: '🚀',
    },
    {
      number: '03',
      title: 'Grow',
      description: 'We monitor results, optimize performance and continuously scale your business.',
      icon: '📈',
    },
  ];

  const packages = [
    {
      name: 'Starter',
      price: '$1,500',
      period: '/month',
      desc: 'Everything you need to establish your digital presence.',
      features: [
        'Core SEO Optimization',
        '1 Paid Advertising Channel',
        'Monthly Performance Report',
        'Email Support',
      ],
      featured: false,
    },
    {
      name: 'Growth',
      price: '$3,200',
      period: '/month',
      desc: 'Powerful marketing solutions for growing businesses.',
      features: [
        'Advanced SEO & Content',
        'Google & Meta Ads',
        'Landing Page Optimization',
        'Bi-Weekly Strategy Calls',
        'Priority Support',
      ],
      featured: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      desc: 'A complete growth solution tailored to your business.',
      features: [
        'Omnichannel Marketing',
        'Custom Content Campaigns',
        'Advanced Analytics',
        'Dedicated Account Manager',
      ],
      featured: false,
    },
  ];

  return (
    <div className="service-page">

      {/* HERO SECTION */}
      <section className="service-hero">
        <div className="hero-content">
          <span className="service-badge">
            <span className="badge-dot"></span>
            WHAT WE DO
          </span>

          <h1>
            We Build Digital
            <span> Experiences </span>
            That Drive Growth.
          </h1>

          <p>
            Smart strategies, creative solutions and powerful digital
            marketing services to help your business stand out,
            connect with customers and grow faster.
          </p>

          <div className="hero-buttons">
            <Link to="/contact" className="hero-btn">
              Explore Our Services <span>↗</span>
            </Link>
            <a href="#our-services" className="hero-text-link">
              Discover More ↓
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>360°</h3>
              <p>Marketing Solutions</p>
            </div>
            <div>
              <h3>100%</h3>
              <p>Growth Focused</p>
            </div>
            <div>
              <h3>24/7</h3>
              <p>Digital Presence</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle circle-one"></div>
          <div className="visual-circle circle-two"></div>

          <div className="visual-card main-visual-card">
            <span className="visual-icon">📊</span>
            <p>Digital Growth</p>
            <h2>Smarter Marketing.</h2>
            <h2 className="gradient-text">Better Results.</h2>

            <div className="visual-chart">
              <div style={{ height: '35%' }}></div>
              <div style={{ height: '55%' }}></div>
              <div style={{ height: '45%' }}></div>
              <div style={{ height: '75%' }}></div>
              <div style={{ height: '65%' }}></div>
              <div style={{ height: '95%' }}></div>
            </div>

            <div className="chart-footer">
              <span>Performance</span>
              <span>Growth Focused ↗</span>
            </div>
          </div>

          <div className="floating-card floating-top">
            <span>✨</span>
            Creative Strategy
          </div>

          <div className="floating-card floating-bottom">
            <span>🚀</span>
            Business Growth
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-list-section" id="our-services">

        <div className="service-section-heading">
          <span className="section-label">OUR EXPERTISE</span>
          <h2>
            Everything Your Business
            <span> Needs to Grow.</span>
          </h2>
          <p>
            Comprehensive digital solutions designed to turn your
            business goals into measurable success.
          </p>
        </div>

        <div className="services-detail-grid">
          {services.map((service) => (
            <div className="service-detail-card" key={service.id}>

              <div className="service-card-header">
                <span className="service-icon">{service.icon}</span>
                <span className="service-number">{service.number}</span>
              </div>

              <h3>{service.title}</h3>

              <p className="service-description">
                {service.description}
              </p>

              <div className="deliverables-heading">
                WHAT'S INCLUDED
              </div>

              <ul className="deliverables-list">
                {service.deliverables.map((item, index) => (
                  <li key={index}>
                    <span className="check-icon">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="service-card-link">
                Let's Discuss <span>↗</span>
              </Link>

            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="process-section">

        <div className="service-section-heading">
          <span className="section-label">OUR PROCESS</span>
          <h2>
            From Ideas to
            <span> Impact.</span>
          </h2>
          <p>
            A simple, transparent and result-oriented approach
            to building your digital success.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step, index) => (
            <div className="process-step" key={step.number}>

              <div className="process-top">
                <span className="process-number">{step.number}</span>
                <span className="process-icon">{step.icon}</span>
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              {index !== 2 && (
                <span className="process-arrow">→</span>
              )}

            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing-section">

        <div className="service-section-heading">
          <span className="section-label">OUR PRICING</span>
          <h2>
            Plans That Fit Your
            <span> Ambition.</span>
          </h2>
          <p>
            Flexible marketing packages designed for every
            stage of your business journey.
          </p>
        </div>

        <div className="pricing-grid">

          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`pricing-card ${pkg.featured ? 'featured' : ''}`}
            >

              {pkg.featured && (
                <span className="popular-tag">MOST POPULAR</span>
              )}

              <div className="pricing-top">
                <span className="pricing-icon">
                  {index === 0 ? '🌱' : index === 1 ? '🚀' : '👑'}
                </span>
                <h3>{pkg.name}</h3>
                <p className="pkg-desc">{pkg.desc}</p>
              </div>

              <div className="price-tag">
                {pkg.price}
                <span>{pkg.period}</span>
              </div>

              <div className="pricing-divider"></div>

              <p className="features-title">PLAN INCLUDES</p>

              <ul className="pkg-features">
                {pkg.features.map((feat, i) => (
                  <li key={i}>
                    <span>✓</span> {feat}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`pricing-btn ${pkg.featured ? 'primary-pricing-btn' : ''}`}
              >
                Get Started <span>↗</span>
              </Link>

            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="service-cta">
        <div className="cta-content">
          <span>READY TO GROW?</span>
          <h2>
            Let's Build Something
            <br />
            <span>Amazing Together.</span>
          </h2>
          <p>
            Your next big opportunity starts with the right strategy.
            Let's make it happen.
          </p>
          <Link to="/contact" className="cta-btn">
            Start Your Project <span>↗</span>
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Service;
