import React from 'react';
import { ArrowUpRight, Sparkles, ShieldCheck } from 'lucide-react';

export default function OverviewSection() {
  return (
    <section className="overview-section" id="overview">
      <div className="overview-grid">
        {/* Main Info Card */}
        <div className="overview-card-main">
          <div className="japanese-symbol">プラ</div>
          <h2 className="hero-left-heading">
            Web solutions without excess. Only impact.
          </h2>
          <p className="hero-left-desc">
            Tailored web development, intuitive user interfaces, and high-performance digital solutions. Designed with mathematical precision for forward-thinking brands.
          </p>
          <div className="hero-action-btns">
            <a href="#services" className="btn-primary">
              <span>our services</span>
              <ArrowUpRight size={18} />
            </a>
            <a href="#work" className="btn-secondary">
              <span>view work</span>
            </a>
          </div>
        </div>

        {/* Side Stat Cards */}
        <div className="overview-card-side">
          <div className="stat-box">
            <div className="widget-header">
              <span className="widget-title">Metrics & Reach</span>
              <Sparkles size={16} color="#ffffff" />
            </div>
            <div className="widget-stat-number">99.8%</div>
            <p className="widget-subtext">
              Client satisfaction across enterprise deployments & bespoke React applications.
            </p>
            <a href="#work" className="widget-pill-btn">
              <span>featured work</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="feature-box">
            <ShieldCheck size={22} color="#10b981" />
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff' }}>
                Bespoke Architecture
              </h4>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '2px' }}>
                Pixel-perfect React & HTML/CSS web design
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
