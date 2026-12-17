import React from 'react';
import { Link } from 'react-router-dom';
import './Service.css';

function Service() {
  const services = [
    {
      id: 1,
      icon: '📈',
      title: 'Search Engine Optimization (SEO)',
      description:
        'Capture high-intent organic traffic and dominate search rankings with technical optimization and authority link building.',
      deliverables: [
        'Technical Site Audits & Fixes',
        'Keyword & Competitor Research',
        'On-Page & Content Optimization',
        'Monthly Ranking & Traffic Reports',
      ],
    },
    {
      id: 2,
      icon: '🎯',
      title: 'Paid Acquisition (PPC & Social Ads)',
      description:
        'Scale customer acquisition rapidly across Google, Meta, and LinkedIn with high-converting ad creative and strict ROI tracking.',
      deliverables: [
        'Campaign Architecture & Setup',
        'A/B Ad Copy & Creative Testing',
        'Conversion & Pixel Tracking',
        'Weekly Bid & Budget Optimization',
      ],
    },
    {
      id: 3,
      icon: '✍️',
      title: 'Content & Brand Marketing',
      description:
        'Turn cold prospects into loyal buyers with persuasive storytelling, educational blogs, and high-converting landing pages.',
      deliverables: [
        'Editorial Content Calendar',
        'SEO Blog Articles & Whitepapers',
        'Landing Page Copywriting',
        'Email Nurture Sequences',
      ],
    },
    {
      id: 4,
      icon: '📊',
      title: 'Conversion Rate Optimization (CRO)',
      description:
        'Get more leads and sales from your existing traffic by removing friction across your website and checkout funnels.',
      deliverables: [
        'User Behavior & Heatmap Analysis',
        'Funnel Drop-Off Diagnostics',
        'Split Testing & UI Improvements',
        'Page Speed & Mobile Optimization',
      ],
    },
  ];

  const packages = [
    {
      name: 'Starter',
      price: '$1,500',
      period: '/month',
      desc: 'Ideal for startups building a steady inbound pipeline.',
      features: [
        'Core SEO Optimization',
        '1 Paid Ad Channel Management',
        'Monthly Performance Report',
        'Email Support',
      ],
      featured: false,
    },
    {
      name: 'Growth',
      price: '$3,200',
      period: '/month',
      desc: 'Best for scaling brands ready to dominate their market.',
      features: [
        'Full-Stack SEO & Content (4 Blogs/mo)',
        'Google & Meta Ads Management',
        'Landing Page CRO Testing',
        'Bi-Weekly Strategy Calls',
      ],
      featured: true,
    },
    {
      name: 'Scale',
      price: 'Custom',
      period: '',
      desc: 'Dedicated growth team for high-volume enterprises.',
      features: [
        'Omnichannel Paid Acquisition',
        'Custom Content & PR Campaigns',
        'Live Analytics Dashboard',
        'Dedicated Slack Channel & Manager',
      ],
      featured: false,
    },
  ];

  return (
    <div className="service-page">
      {/* Header Section */}
      <section className="service-hero">
        <span className="service-badge">Our Capabilities</span>
        <h1>
          Full-Funnel Marketing Built for <span>ROI</span>
        </h1>
        <p>
          From attracting qualified visitors to converting them into repeat
          customers, we build end-to-end growth engines tailored to your goals.
        </p>
      </section>

      {/* Detailed Services Grid */}
      <section className="services-list-section">
        <div className="services-detail-grid">
          {services.map((service) => (
            <div key={service.id} className="service-detail-card">
              <div className="service-card-top">
                <span className="service-icon">{service.icon}</span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </div>
              <ul className="deliverables-list">
                {service.deliverables.map((item, index) => (
                  <li key={index}>✓ {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* How We Work (3-Step Process) */}
      <section className="process-section">
        <div className="section-heading">
          <h2>How We Work</h2>
          <p>A proven framework that takes you from audit to scale.</p>
        </div>

        <div className="process-grid">
          <div className="process-step">
            <span className="step-number">01</span>
            <h3>Audit & Discovery</h3>
            <p>
              We analyze your current funnel, competitors, and analytics to find
              immediate growth opportunities.
            </p>
          </div>
          <div className="process-step">
            <span className="step-number">02</span>
            <h3>Strategy & Launch</h3>
            <p>
              We build custom campaigns, tracking setups, and landing pages
              aligned with your revenue targets.
            </p>
          </div>
          <div className="process-step">
            <span className="step-number">03</span>
            <h3>Optimize & Scale</h3>
            <p>
              Using live conversion data, we double down on winning channels and
              cut wasted ad spend.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="pricing-section">
        <div className="section-heading">
          <h2>Transparent Packages</h2>
          <p>Flexible monthly retainers with no hidden fees.</p>
        </div>

        <div className="pricing-grid">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`pricing-card ${pkg.featured ? 'featured' : ''}`}
            >
              {pkg.featured && <span className="popular-tag">Most Popular</span>}
              <h3>{pkg.name}</h3>
              <div className="price-tag">
                {pkg.price}
                <span>{pkg.period}</span>
              </div>
              <p className="pkg-desc">{pkg.desc}</p>
              <ul className="pkg-features">
                {pkg.features.map((feat, i) => (
                  <li key={i}>✓ {feat}</li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={pkg.featured ? 'btn-primary full-width' : 'btn-secondary full-width'}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Service;
