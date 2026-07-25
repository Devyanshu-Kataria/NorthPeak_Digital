import React, { useState } from 'react';
import { Check, ArrowRight, Zap, Shield, Crown } from 'lucide-react';

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState('project');

  const plans = [
    {
      id: 'core',
      name: 'Basic Website & SEO',
      icon: <Zap size={22} className="pricing-plan-icon" />,
      tagline: 'Perfect for small businesses wanting a modern, fast-loading website.',
      priceProject: '₹75,000',
      priceMonthly: '₹25,000',
      period: billingCycle === 'project' ? '/ project' : '/ month',
      badge: 'STARTER',
      features: [
        'Custom 5-Page Responsive Website',
        'Fast Loading & Mobile Friendly',
        'Google Search (SEO) Setup',
        'Contact Form & Google Maps',
        'Easy Content Management',
        '2 Weeks Free Post-Launch Support'
      ],
      ctaText: 'Start Basic Website',
      popular: false
    },
    {
      id: 'growth',
      name: 'E-Commerce & Online Store',
      icon: <Crown size={22} className="pricing-plan-icon" />,
      tagline: 'Complete online store setup with payment gateway and mobile app.',
      priceProject: '₹1,95,000',
      priceMonthly: '₹65,000',
      period: billingCycle === 'project' ? '/ project' : '/ month',
      badge: 'MOST POPULAR',
      features: [
        'Full Shopify or Custom Online Store',
        'Android & iOS Mobile Application',
        'Easy Payment Gateway Checkout',
        'Product Inventory & Order Setup',
        'Google SEO & Sales Strategy',
        '4 Weeks Free Dedicated Support'
      ],
      ctaText: 'Get E-Commerce Package',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Custom Software & Full Package',
      icon: <Shield size={22} className="pricing-plan-icon" />,
      tagline: 'Complete custom software, mobile app, and ongoing technical support.',
      priceProject: '₹4,50,000',
      priceMonthly: '₹1,50,000',
      period: billingCycle === 'project' ? '/ project' : '/ month',
      badge: 'ENTERPRISE',
      features: [
        'Custom Web Software & Tools',
        'Secure Database & User Login System',
        'Full E-Commerce + Mobile App Integration',
        'Complete Google SEO & Marketing Strategy',
        'Dedicated Lead Developer & PM',
        'Priority Technical Support & Upgrades'
      ],
      ctaText: 'Contact Development Team',
      popular: false
    }
  ];

  return (
    <section className="section-container pricing-grey-theme" id="pricing">
      <div className="section-header-centered" style={{ marginBottom: '36px' }}>
        <span className="section-tag-offwhite">[PRICING ]</span>
        <h2 className="section-title-offwhite">Clear & Transparent Plans</h2>
        <p className="section-subtitle-offwhite" style={{ maxWidth: '680px', marginInLine: 'auto' }}>
          Affordable, straightforward pricing packages designed for businesses at any stage.
        </p>

        {/* Project vs Retainer Billing Toggle */}
        <div className="pricing-billing-toggle-wrapper">
          <button 
            onClick={() => setBillingCycle('project')}
            className={`billing-toggle-btn ${billingCycle === 'project' ? 'active' : ''}`}
          >
            Project-Based
          </button>
          <button 
            onClick={() => setBillingCycle('monthly')}
            className={`billing-toggle-btn ${billingCycle === 'monthly' ? 'active' : ''}`}
          >
            Monthly Maintenance
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="pricing-grid-container">
        {plans.map((p) => (
          <div key={p.id} className={`pricing-card-item ${p.popular ? 'popular-card' : ''}`}>
            {p.popular && (
              <div className="pricing-popular-badge-bar">
                <span>MOST POPULAR CHOICE</span>
              </div>
            )}

            <div className="pricing-card-header">
              <div className="pricing-plan-top-row">
                <span className={`pricing-badge ${p.popular ? 'popular' : ''}`}>{p.badge}</span>
                {p.icon}
              </div>

              <h3 className="pricing-plan-title">{p.name}</h3>
              <p className="pricing-plan-tagline">{p.tagline}</p>
            </div>

            <div className="pricing-price-box">
              <span className="pricing-amount">
                {billingCycle === 'project' ? p.priceProject : p.priceMonthly}
              </span>
              <span className="pricing-period">{p.period}</span>
            </div>

            <ul className="pricing-features-list">
              {p.features.map((feat, i) => (
                <li key={i}>
                  <div className="pricing-check-icon">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="pricing-card-footer">
              <a href="#contact" className={`pricing-cta-btn ${p.popular ? 'popular' : ''}`}>
                <span>{p.ctaText}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
