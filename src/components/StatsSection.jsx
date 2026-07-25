import React from 'react';
import { Award, Globe, HeartHandshake, Layers } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      number: '120+',
      label: 'Projects Delivered',
      detail: 'Tailored web apps & brand systems',
      icon: <Layers size={22} color="#111111" />
    },
    {
      number: '98%',
      label: 'Client Retention',
      detail: 'Long-term digital partnerships',
      icon: <HeartHandshake size={22} color="#111111" />
    },
    {
      number: '4.9/5',
      label: 'Average Rating',
      detail: 'Top-tier client satisfaction',
      icon: <Award size={22} color="#111111" />
    },
    {
      number: '40+',
      label: 'Countries Served',
      detail: 'Global digital footprint',
      icon: <Globe size={22} color="#111111" />
    }
  ];

  return (
    <section className="stats-section-standalone" id="impact-stats">
      <div className="stats-standalone-container">
        {/* Centered Header Bar without Explore Work Button */}
        <div className="stats-header-bar-centered">
          <span className="stats-tag-badge">[ AGENCY IMPACT & NUMBERS ]</span>
          <h3 className="stats-title-text">Proven Results That Drive Growth</h3>
        </div>

        {/* 4 Pure Display Stat Cards in Light Grey Theme (No Links) */}
        <div className="stats-cards-grid-standalone">
          {stats.map((st, idx) => (
            <div key={idx} className="stat-card-standalone-item">
              <div className="stat-card-top-row">
                <div className="stat-icon-wrapper">{st.icon}</div>
              </div>
              <div className="stat-number-text">{st.number}</div>
              <div className="stat-label-text">{st.label}</div>
              <p className="stat-detail-text">{st.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
